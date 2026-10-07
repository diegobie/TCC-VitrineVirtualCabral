import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

import Header from "../componentes/header";
import Footer from "../componentes/footer";
import { Cores } from "../../globais/cores";
import { styles } from '../../globais/styles';
import { formatCurrencyBRL, Props } from "../../globais/props";
import { getProdutosPorComercio, produto } from "../../bancoDeDados/produtos";
import { getComercioPorId } from "../../bancoDeDados/lojas";

export default function TelaProdutosComercio({
  onProfilePress,
  onFilterPress,
  onHelpPress,
  onTabChange,
}: Props) {
  const { idComercio } = useLocalSearchParams<{ idComercio: string }>();

  const [nomeComercio, setNomeComercio] = useState<string>("");
  const [todosProdutos, setTodosProdutos] = useState<produto[]>([]);
  const [busca, setBusca] = useState<string>("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!idComercio) return;
    let ativo = true;

    setCarregando(true);
    Promise.all([
      getComercioPorId(idComercio),
      getProdutosPorComercio(idComercio),
    ])
      .then(([comercio, listaProdutos]) => {
        if (!ativo) return;
        if (comercio) setNomeComercio(comercio.name);
        setTodosProdutos(listaProdutos || []);
      })
      .catch((err) => {
        console.error("Erro ao carregar produtos:", err);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [idComercio]);

  // Filtra de forma segura garantindo que campos indefinidos não quebrem a app
  const produtosFiltrados = todosProdutos.filter((item) => {
    const termo = busca.toLowerCase().trim();
    if (!termo) return true;

    const descricaoMatch = item.descricao?.toLowerCase().includes(termo);
    const categoriaMatch = item.categoria?.toLowerCase().includes(termo);

    return descricaoMatch || categoriaMatch;
  });

  if (carregando) {
    return (
      <View style={styles.containerLoadingProdutos}>
        <ActivityIndicator size="large" color={Cores.Principal} />
      </View>
    );
  }

  return (
    <View style={styles.containerProdutos}>
      <Header
        onProfilePress={onProfilePress}
        onFilterPress={onFilterPress}
        onHelpPress={onHelpPress}
        onSearch={(texto) => setBusca(texto)}
        placeholder="Pesquisar produtos..."
      />

      <View style={styles.contentProdutos}>
        {/* Barra de navegação interna com botão voltar */}
        <View style={styles.topBarProdutos}>
          <Pressable onPress={() => router.back()} style={styles.botaoVoltarProdutos}>
            <Feather name="arrow-left" size={22} color={Cores.Principal} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.tituloHeaderProdutos}>Cardápio / Produtos</Text>
            {nomeComercio ? (
              <Text style={styles.subtituloHeaderProdutos} numberOfLines={1}>
                {nomeComercio}
              </Text>
            ) : null}
          </View>
        </View>

        {/* Lista de Produtos ou Mensagem Vazia */}
        <FlatList
          data={produtosFiltrados}
          keyExtractor={(item, index) =>
            item?.id ? String(item.id) : `produto-${index}`
          }
          contentContainerStyle={styles.listContentProdutos}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainerProdutos}>
              <Feather name="search" size={48} color="#CCC" />
              <Text style={styles.emptyTextProdutos}>
                {busca
                  ? "Nenhum produto encontrado para essa busca."
                  : "Nenhum produto cadastrado para este estabelecimento."}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.cardProdutos}>
              <View style={styles.cardHeaderProdutos}>
                <Text style={styles.cardCategoriaProdutos}>
                  {item.categoria ? item.categoria.toUpperCase() : "GERAL"}
                </Text>
                <Text style={styles.cardPrecoProdutos}>
                  {formatCurrencyBRL(item.preco)}
                </Text>
              </View>

              <View style={styles.cardBodyProdutos}>
                <View style={styles.iconeWrapperProdutos}>
                  <Feather name="tag" size={18} color={Cores.Principal} />
                </View>
                <Text style={styles.cardDescricaoProdutos}>
                  {item.descricao || "Sem descrição disponível."}
                </Text>
              </View>
            </View>
          )}
        />
      </View>

      <Footer activeTab="home" onTabChange={onTabChange} tipoUser="cliente" />
    </View>
  );
}

