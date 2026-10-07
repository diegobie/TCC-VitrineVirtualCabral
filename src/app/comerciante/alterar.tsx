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
  getComercioPorId,
  atualizarComercio,
  getCategorias,
  categoria,
} from "../../bancoDeDados/lojas";

export default function TelaAlterar() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [gastoMedio, setGastoMedio] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [categoriaSelecionadaId, setCategoriaSelecionadaId] = useState<number | null>(null);
  const [categoriasPrincipais, setCategoriasPrincipais] = useState<categoria[]>([]);

  useEffect(() => {
    if (!id) return;
    let ativo = true;

    Promise.all([getComercioPorId(id), getCategorias()])
      .then(([comercioEncontrado, todasCategorias]) => {
        if (!ativo) return;

        if (comercioEncontrado) {
          setNome(comercioEncontrado.name);
          setEndereco(comercioEncontrado.address ?? '');
          setGastoMedio(comercioEncontrado.averageSpend?.toString() ?? '');
          setImagemUrl(comercioEncontrado.imageUrl ?? '');
          setCategoriaSelecionadaId(comercioEncontrado.categoriaId ?? null);
        }

        setCategoriasPrincipais(todasCategorias.filter((c) => c.categoriaPaiId === null));
      })
      .catch((err) => {
        console.error('Erro ao carregar comércio:', err);
        Alert.alert('Erro', 'Não foi possível carregar os dados do comércio.');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [id]);

  const handleEnviar = async () => {
    if (!id) {
      Alert.alert('Erro', 'Não foi possível identificar o estabelecimento.');
      return;
    }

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
      await atualizarComercio(id, {
        name: nome.trim(),
        address: endereco.trim(),
        averageSpend: gastoNumero,
        imageUrl: imagemUrl.trim() || undefined,
        categoriaId: categoriaSelecionadaId ?? undefined,
      });

      Alert.alert('Sucesso', 'Dados atualizados!');
      router.back();
    } catch (error) {
      console.error('Erro ao atualizar comércio:', error);
      Alert.alert('Erro', 'Não foi possível salvar as alterações. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  if (carregando) {
    return (
      <SafeAreaView style={[styles.safeAreaAvaliar, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Cores.Principal} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaAvaliar}>
      <ScrollView>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.headerAvaliar}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Voltar">
            <Feather name="arrow-left" size={24} color={Cores.Principal} />
          </Pressable>
          <Text style={styles.tituloAvaliar}>Alterar dados</Text>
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
              <Text style={styles.botaoEnviarAvaliarTexto}>Salvar alterações</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
}