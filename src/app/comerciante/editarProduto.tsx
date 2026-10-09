import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

import { styles } from "../../globais/styles";
import { Cores } from "../../globais/cores";
import {
  criarProduto,
  atualizarProduto,
  getProdutosPorComercio,
} from "../../bancoDeDados/produtos";

export default function TelaEditarProduto() {
  const { idComercio, idProduto } = useLocalSearchParams<{
    idComercio: string;
    idProduto?: string;
  }>();

  const editando = !!idProduto;

  const [carregando, setCarregando] = useState(editando);
  const [enviando, setEnviando] = useState(false);

  const [descricao, setDescricao] = useState("");
  const [categoria, setCategoria] = useState("");
  const [preco, setPreco] = useState("");
  //const [estoque, setEstoque] = useState("");

  useEffect(() => {
    if (!editando || !idComercio) return;
    let ativo = true;

    getProdutosPorComercio(idComercio)
      .then((lista) => {
        if (!ativo) return;
        const prod = lista.find((p) => String(p.id) === idProduto);
        if (prod) {
          setDescricao(prod.descricao ?? "");
          setCategoria(prod.categoria ?? "");
          setPreco(String(prod.preco ?? ""));
          //setEstoque(String(prod.estoque ?? ""));
        }
      })
      .catch((err) => {
        console.error("Erro ao carregar produto:", err);
        Alert.alert("Erro", "Não foi possível carregar os dados do produto.");
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => { ativo = false; };
  }, [idProduto, idComercio]);

  const handleEnviar = async () => {
    if (!descricao.trim()) {
      Alert.alert("Campo obrigatório", "Informe a descrição do produto.");
      return;
    }

    const precoNum = Number(preco.replace(",", "."));
    if (!preco.trim() || isNaN(precoNum) || precoNum < 0) {
      Alert.alert("Preço inválido", "Informe um preço válido.");
      return;
    }

    // const estoqueNum = estoque.trim() ? Number(estoque) : 0;
    // if (isNaN(estoqueNum) || estoqueNum < 0) {
    //   Alert.alert("Estoque inválido", "Informe um número válido para o estoque.");
    //   return;
    // }

    setEnviando(true);
    try {
      if (editando && idProduto) {
        await atualizarProduto(Number(idProduto), {
          descricao: descricao.trim(),
          categoria: categoria.trim(),
          preco: precoNum,
          //estoque: estoqueNum,
        });
        Alert.alert("Sucesso", "Produto atualizado!");
      } else {
        await criarProduto({
          descricao: descricao.trim(),
          categoria: categoria.trim(),
          preco: precoNum,
          //estoque: estoqueNum,
          estabelecimentoId: idComercio!,
        });
        Alert.alert("Sucesso", "Produto cadastrado!");
      }

      router.back();
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      Alert.alert("Erro", "Não foi possível salvar o produto. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  };

  if (carregando) {
    return (
      <SafeAreaView style={[styles.safeAreaAvaliar, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={Cores.Principal} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaAvaliar}>
      <ScrollView>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.headerAvaliar}>
            <Pressable onPress={() => router.back()} accessibilityLabel="Voltar">
              <Feather name="arrow-left" size={24} color={Cores.Principal} />
            </Pressable>
            <Text style={styles.tituloAvaliar}>
              {editando ? "Editar produto" : "Novo produto"}
            </Text>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView contentContainerStyle={styles.conteudoAvaliar}>
            <Text style={styles.labelAvaliar}>Descrição do produto *</Text>
            <TextInput
              style={styles.inputComentarioAvaliar}
              value={descricao}
              onChangeText={setDescricao}
              placeholder="Ex: X-Burguer com bacon"
              placeholderTextColor="#999"
            />

            <Text style={styles.labelAvaliar}>Categoria</Text>
            <TextInput
              style={styles.inputComentarioAvaliar}
              value={categoria}
              onChangeText={setCategoria}
              placeholder="Ex: Lanches, Bebidas..."
              placeholderTextColor="#999"
            />

            <Text style={styles.labelAvaliar}>Preço (R$) *</Text>
            <TextInput
              style={styles.inputComentarioAvaliar}
              value={preco}
              onChangeText={setPreco}
              placeholder="Ex: 29,90"
              placeholderTextColor="#999"
              keyboardType="decimal-pad"
            />

            {/* <Text style={styles.labelAvaliar}>Estoque</Text>
            <TextInput
              style={styles.inputComentarioAvaliar}
              value={estoque}
              onChangeText={setEstoque}
              placeholder="Ex: 100"
              placeholderTextColor="#999"
              keyboardType="number-pad"
            /> */}

            <TouchableOpacity
              style={styles.botaoEnviarAvaliar}
              onPress={handleEnviar}
              disabled={enviando}
            >
              {enviando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.botaoEnviarAvaliarTexto}>
                  {editando ? "Salvar alterações" : "Cadastrar produto"}
                </Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}