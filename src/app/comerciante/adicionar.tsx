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
import { router } from "expo-router";

import { styles } from "../styles";
import { Cores } from "../globais/cores";
import {
  criarComercio,
  getCategorias,
  categoria,
} from "../../bancoDeDados/lojas";

export default function TelaAdicionar() {
  const [carregandoCategorias, setCarregandoCategorias] = useState(true);
  const [enviando, setEnviando] = useState(false);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [gastoMedio, setGastoMedio] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [categoriaSelecionadaId, setCategoriaSelecionadaId] = useState<number | null>(null);
  const [categoriasPrincipais, setCategoriasPrincipais] = useState<categoria[]>([]);

  useEffect(() => {
    let ativo = true;

    getCategorias()
      .then((todasCategorias) => {
        if (!ativo) return;
        setCategoriasPrincipais(todasCategorias.filter((c) => c.categoriaPaiId === null));
      })
      .catch((err) => {
        console.error('Erro ao carregar categorias:', err);
        Alert.alert('Erro', 'Não foi possível carregar as categorias.');
      })
      .finally(() => {
        if (ativo) setCarregandoCategorias(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  const handleEnviar = async () => {
    if (!nome.trim()) {
      Alert.alert('Nome obrigatório', 'Informe o nome do comércio.');
      return;
    }

    const gastoNumero = gastoMedio.trim() ? Number(gastoMedio.replace(',', '.')) : undefined;
    if (gastoMedio.trim() && Number.isNaN(gastoNumero)) {
      Alert.alert('Valor inválido', 'Informe um número válido para o gasto médio.');
      return;
    }

    setEnviando(true);
    try {
      await criarComercio({
        name: nome.trim(),
        address: endereco.trim() || undefined,
        averageSpend: gastoNumero,
        imageUrl: imagemUrl.trim() || undefined,
        categoriaId: categoriaSelecionadaId ?? undefined,
      });

      Alert.alert('Sucesso', 'Comércio cadastrado!');
      router.back();
    } catch (error) {
      console.error('Erro ao criar comércio:', error);
      Alert.alert('Erro', 'Não foi possível cadastrar o comércio. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  if (carregandoCategorias) {
    return (
      <SafeAreaView style={[styles.safeAreaAvaliar, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Cores.Principal} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaAvaliar}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.headerAvaliar}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Voltar">
            <Feather name="arrow-left" size={24} color={Cores.Principal} />
          </Pressable>
          <Text style={styles.tituloAvaliar}>Novo comércio</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.conteudoAvaliar}>
          <Text style={styles.labelAvaliar}>Nome do comércio</Text>
          <TextInput
            style={styles.inputComentarioAvaliar}
            value={nome}
            onChangeText={setNome}
            placeholder="Nome do comércio"
            placeholderTextColor="#999"
          />

          <Text style={styles.labelAvaliar}>Endereço</Text>
          <TextInput
            style={styles.inputComentarioAvaliar}
            value={endereco}
            onChangeText={setEndereco}
            placeholder="Rua, número - bairro"
            placeholderTextColor="#999"
          />

          <Text style={styles.labelAvaliar}>Gasto médio por pessoa (R$)</Text>
          <TextInput
            style={styles.inputComentarioAvaliar}
            value={gastoMedio}
            onChangeText={setGastoMedio}
            placeholder="Ex: 42.00"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
          />

          <Text style={styles.labelAvaliar}>Imagem</Text>
          <TextInput
            style={styles.inputComentarioAvaliar}
            value={imagemUrl}
            onChangeText={setImagemUrl}
            placeholder="https://..."
            placeholderTextColor="#999"
            autoCapitalize="none"
          />

          <Text style={styles.labelAvaliar}>Categoria</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {categoriasPrincipais.map((cat) => {
              const selecionada = categoriaSelecionadaId === cat.id;
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => setCategoriaSelecionadaId(cat.id)}
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 14,
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: Cores.Principal,
                    backgroundColor: selecionada ? Cores.Principal : 'transparent',
                  }}
                >
                  <Text style={{ color: selecionada ? '#fff' : Cores.Principal, fontSize: 13 }}>
                    {cat.nome}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.botaoEnviarAvaliar}
            onPress={handleEnviar}
            disabled={enviando}
          >
            {enviando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.botaoEnviarAvaliarTexto}>Cadastrar comércio</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}