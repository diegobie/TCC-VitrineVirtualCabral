import React, { useState } from 'react';
import { router, Stack } from 'expo-router';
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { styles } from '../../globais/styles';
import { supabase } from '@/src/bancoDeDados/supabaseClient';

interface EscolhaScreenProps {
  onFazerCadastro?: () => void;
}

type TipoUsuario = 'cliente' | 'comerciante';

export default function EscolhaScreen({ onFazerCadastro }: EscolhaScreenProps) {
  const [loading, setLoading] = useState(false);
  const [tipoCarregando, setTipoCarregando] = useState<TipoUsuario | null>(null);

  const handleEscolha = async (tipo: TipoUsuario) => {
  setLoading(true);
  setTipoCarregando(tipo);

  try {
    // Verifica se existe um usuário autenticado
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      Alert.alert(
        'Erro',
        'Usuário não autenticado. Faça login novamente.'
      );
      return;
    }

    // Salva o tipo escolhido no perfil do usuário
    const { error } = await supabase
      .from('usuarios')
      .upsert(
        {
          id: user.id,
          tipo_usuario: tipo,
        },
        {
          onConflict: 'id',
        }
      );

    if (error) {
      console.error('Erro ao salvar tipo de usuário:', error);
      Alert.alert('Erro', 'Não foi possível salvar seu tipo de usuário.');
      return;
    }

    // Redireciona de acordo com o tipo escolhido
    if (tipo === 'cliente') {
      router.replace('/cliente/home');
    } else {
      router.replace('/comerciante/home');
    }
  } catch (error) {
    Alert.alert('Erro', 'Ocorreu um erro ao confirmar. Tente novamente.');
  } finally {
    setLoading(false);
    setTipoCarregando(null);
  }
};

  return (
    
    <SafeAreaView style={styles.safeAreaCadastro}>
      
      <KeyboardAvoidingView
        style={styles.containerCadastro}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.logoContainerCadastro}>
          <Text style={styles.logoInCadastro}>in</Text>
          <Text style={styles.logoChargeCadastro}>charge</Text>
        </View>

        <View style={styles.cardCadastro}>
          <Text style={styles.cardTitleCadastro}>Você é:</Text>

          <TouchableOpacity
            style={[styles.buttonCadastro, loading && styles.buttonDisabledCadastro]}
            onPress={() => handleEscolha('cliente')}
            activeOpacity={0.85}
            disabled={loading}
          >
            {tipoCarregando === 'cliente' ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonTextCadastro}>Cliente</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buttonCadastro, loading && styles.buttonDisabledCadastro]}
            onPress={() => handleEscolha('comerciante')}
            activeOpacity={0.85}
            disabled={loading}
          >
            {tipoCarregando === 'comerciante' ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonTextCadastro}>Comerciante</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}