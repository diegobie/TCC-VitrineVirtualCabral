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
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, Feather, FontAwesome, Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

import { styles } from "../../globais/styles";
import { Cores } from "../../globais/cores";
import { salvarComentario } from "@/src/bancoDeDados/avaliacoes";
import { supabase } from '@/src/bancoDeDados/supabaseClient';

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
  const [gastoMedio, setGastoMedio] = useState(''); // ← faltava isso
  const [enviando, setEnviando] = useState(false);
  const [identificar, setIdentificar] = useState(false);

  const handleEnviar = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
      Alert.alert('Erro', 'Você precisa estar logado para avaliar.');
      return;
    }

    const uid = user.id;

    if (notaSelecionada === 0) {
      Alert.alert('Selecione uma nota', 'Escolha de 1 a 5 estrelas antes de enviar.');
      return;
    }

    if (!id) {
      Alert.alert('Erro', 'Não foi possível identificar o estabelecimento.');
      return;
    }

    const gastoNumero = gastoMedio.trim() ? Number(gastoMedio.replace(',', '.')) : undefined;
    if (gastoMedio.trim() && Number.isNaN(gastoNumero)) {
      Alert.alert('Valor inválido', 'Informe um número válido para o gasto.');
      return;
    }

    setEnviando(true);
    try {
      await salvarComentario({
        comercioId: id,
        usuarioId: uid,
        rating: notaSelecionada,
        texto: comentarioTexto,
        gasto: gastoNumero,
        identificar: identificar,
      });

      router.back();
    } catch (error) {
      console.error('Erro ao salvar avaliação:', error);
      Alert.alert('Erro', 'Não foi possível enviar sua avaliação. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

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
          <Pressable
            onPress={() => setIdentificar((valor) => !valor)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              marginTop: 16,
              marginBottom: 18,
            }}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: identificar }}
          >
            <Ionicons
              name={identificar ? "checkbox" : "square-outline"}
              size={24}
              color={Cores.Principal}
            />

            <View style={{ flex: 1 }}>
              <Text style={{ color: Cores.Principal, fontWeight: "600" }}>
                Quero me identificar nesta avaliação
              </Text>
              <Text style={{ color: "#777", fontSize: 12, marginTop: 3 }}>
                {identificar
                  ? "Seu nome será exibido junto ao comentário."
                  : "Seu nome não será exibido junto ao comentário."}
              </Text>
            </View>
          </Pressable>
          <Text style={styles.labelAvaliar}>Quanto gastou? (R$)</Text>
          <TextInput
            style={styles.inputGastoAvaliar}
            value={gastoMedio}
            onChangeText={setGastoMedio}
            placeholder="Ex: 42.00"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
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
      </ScrollView>
      
    </SafeAreaView>
  );
}