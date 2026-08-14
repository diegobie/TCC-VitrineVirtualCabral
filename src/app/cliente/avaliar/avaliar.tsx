import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, Feather, FontAwesome } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

import { styles } from "../../styles";
import { Cores } from "../../globais/cores";
import { salvarComentario } from "../../../bancoDeDados/comentarios";

function StarRatingInput({ rating, onChange, max = 5 }: { rating: number; onChange: (n: number) => void; max?: number }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
      {Array.from({ length: max }).map((_, index) => (
        <Pressable key={index} onPress={() => onChange(index + 1)}>
          <FontAwesome
            name={index < rating ? "star" : "star-o"}
            size={40}
            color={Cores.amarelo}
          />
        </Pressable>
      ))}
    </View>
  );
}

export default function TelaAvaliar() {
  const { id, nome } = useLocalSearchParams<{ id: string; nome?: string }>();

  const [notaSelecionada, setNotaSelecionada] = useState(0);
  const [comentarioTexto, setComentarioTexto] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleEnviar = async () => {
    if (notaSelecionada === 0) {
      Alert.alert('Selecione uma nota', 'Escolha de 1 a 5 estrelas antes de enviar.');
      return;
    }

    if (!id) {
      Alert.alert('Erro', 'Não foi possível identificar o estabelecimento.');
      return;
    }

    setEnviando(true);
    try {
      await salvarComentario({
        comercioId: id,
        rating: notaSelecionada,
        texto: comentarioTexto,
      });

      router.back();
    } catch (error) {
      console.error('Erro ao salvar avaliação:', error); // ← adiciona isso
      Alert.alert('Erro', 'Não foi possível enviar sua avaliação. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaAvaliar}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.headerAvaliar}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Voltar">
            <Feather name="arrow-left" size={24} color={Cores.laranjaPrincipal} />
          </Pressable>
          <Text style={styles.tituloAvaliar}>Avaliar estabelecimento</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.conteudoAvaliar}>
          {nome && <Text style={styles.nomeComercioAvaliar}>{nome}</Text>}

          <Text style={styles.labelAvaliar}>Qual foi sua experiência?</Text>
          <StarRatingInput rating={notaSelecionada} onChange={setNotaSelecionada} />

          <Text style={styles.labelAvaliar}>Conte mais (opcional)</Text>
          <TextInput
            style={styles.inputComentarioAvaliar}
            placeholder="O que você achou do atendimento, do produto, do ambiente..."
            placeholderTextColor="#999"
            value={comentarioTexto}
            onChangeText={setComentarioTexto}
            multiline
            numberOfLines={5}
          />

          <TouchableOpacity
            style={[
              styles.botaoEnviarAvaliar,
              notaSelecionada === 0 && styles.botaoEnviarAvaliarDesabilitado,
            ]}
            onPress={handleEnviar}
            disabled={notaSelecionada === 0 || enviando}
          >
            {enviando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.botaoEnviarAvaliarTexto}>Enviar avaliação</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}