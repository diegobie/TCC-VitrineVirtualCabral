import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams, useFocusEffect } from "expo-router";

import { styles } from "../../globais/styles";
import { Cores } from "../../globais/cores";
import { formatCurrencyBRL } from "../../globais/props";
import { getProdutosPorComercio, produto, deletarProduto } from "../../bancoDeDados/produtos";
import { getComercioPorId } from "../../bancoDeDados/lojas";

export default function TelaProdutosComerciante() {
    
  const { idComercio, avisoModeracao } = useLocalSearchParams<{
    idComercio: string;
    avisoModeracao?: string;
    }>();

    // Mostra o aviso assim que chegar na tela
    useEffect(() => {
    if (avisoModeracao) {
        Alert.alert(
        '⚠️ Conteúdo não permitido',
        avisoModeracao,
        [{ text: 'Entendi' }]
        );
    }
    }, [avisoModeracao]);

  const [nomeComercio, setNomeComercio] = useState("");
  const [todosProdutos, setTodosProdutos] = useState<produto[]>([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);

  const carregarDados = useCallback(() => {
    if (!idComercio) return;
    setCarregando(true);

    Promise.all([
      getComercioPorId(idComercio),
      getProdutosPorComercio(idComercio),
    ])
      .then(([comercio, lista]) => {
        if (comercio) setNomeComercio(comercio.name);
        setTodosProdutos(lista || []);
      })
      .catch((err) => console.error("Erro ao carregar produtos:", err))
      .finally(() => setCarregando(false));
  }, [idComercio]);

  // Recarrega sempre que a tela recebe foco (ex: ao voltar do editar)
  useFocusEffect(carregarDados);

  const handleDeletar = (item: produto) => {
    Alert.alert(
      "Excluir produto",
      `Deseja excluir "${item.descricao}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deletarProduto(item.id);
              setTodosProdutos((atual) => atual.filter((p) => p.id !== item.id));
            } catch {
              Alert.alert("Erro", "Não foi possível excluir o produto.");
            }
          },
        },
      ]
    );
  };

  const produtosFiltrados = todosProdutos.filter((item) => {
    const termo = busca.toLowerCase().trim();
    if (!termo) return true;
    return (
      item.descricao?.toLowerCase().includes(termo) ||
      item.categoria?.toLowerCase().includes(termo)
    );
  });

  if (carregando) {
    return (
      <View style={styles.containerLoadingProdutos}>
        <ActivityIndicator size="large" color={Cores.Principal} />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Cores.fundo }}>
      {/* Header */}
      <View style={styles.topBarProdutos}>
        <Pressable onPress={() => router.back()} style={styles.botaoVoltarProdutos}>
          <Feather name="arrow-left" size={22} color={Cores.Principal} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.tituloHeaderProdutos}>Produtos</Text>
          {nomeComercio ? (
            <Text style={styles.subtituloHeaderProdutos} numberOfLines={1}>
              {nomeComercio}
            </Text>
          ) : null}
        </View>
        {/* Botão adicionar novo produto */}
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/comerciante/editarProduto",
              params: { idComercio },
            })
          }
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            backgroundColor: Cores.Principal,
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
          }}
        >
          <Feather name="plus" size={16} color="#fff" />
          <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 13 }}>
            Novo
          </Text>
        </Pressable>
      </View>

      {/* Busca */}
      <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
        <TextInput
          value={busca}
          onChangeText={setBusca}
          placeholder="Pesquisar produtos..."
          placeholderTextColor="#999"
          style={{
            backgroundColor: "#fff",
            borderRadius: 10,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderWidth: 1,
            borderColor: "#E0E0E0",
            fontSize: 14,
          }}
        />
      </View>

      {/* Lista */}
      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item, i) => (item?.id ? String(item.id) : `p-${i}`)}
        contentContainerStyle={styles.listContentProdutos}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainerProdutos}>
            <Feather name="package" size={48} color="#CCC" />
            <Text style={styles.emptyTextProdutos}>
              {busca
                ? "Nenhum produto encontrado para essa busca."
                : "Nenhum produto cadastrado ainda."}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardProdutos}>
            {/* Linha superior: categoria + preço */}
            <View style={styles.cardHeaderProdutos}>
              <Text style={styles.cardCategoriaProdutos}>
                {item.categoria ? item.categoria.toUpperCase() : "GERAL"}
              </Text>
              <Text style={styles.cardPrecoProdutos}>
                {formatCurrencyBRL(item.preco)}
              </Text>
            </View>

            {/* Descrição */}
            <View style={styles.cardBodyProdutos}>
              <View style={styles.iconeWrapperProdutos}>
                <Feather name="tag" size={18} color={Cores.Principal} />
              </View>
              <Text style={styles.cardDescricaoProdutos}>
                {item.descricao || "Sem descrição."}
              </Text>
            </View>

            {/* Estoque
            <Text style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
              Estoque: {item.estoque ?? "—"}
            </Text> */}

            {/* Ações: Editar e Excluir */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-end",
                gap: 12,
                marginTop: 10,
                borderTopWidth: 1,
                borderTopColor: "#F0F0F0",
                paddingTop: 8,
              }}
            >
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/comerciante/editarProduto",
                    params: { idComercio, idProduto: String(item.id) },
                  })
                }
                style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              >
                <Feather name="edit-2" size={14} color={Cores.Principal} />
                <Text style={{ color: Cores.Principal, fontSize: 13, fontWeight: "bold" }}>
                  Editar
                </Text>
              </Pressable>

              <Pressable
                onPress={() => handleDeletar(item)}
                style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              >
                <Feather name="trash-2" size={14} color={Cores.Destaques} />
                <Text style={{ color: Cores.Destaques, fontSize: 13, fontWeight: "bold" }}>
                  Excluir
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}