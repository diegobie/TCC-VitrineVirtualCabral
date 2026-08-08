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
import { styles } from '../../styles';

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
      if (tipo === 'cliente') {
        router.push('../../cliente/home/home');
      } else {
        router.push('../../comerciante/home/home');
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
      <Stack.Screen options={{ animation: 'fade' }} />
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