
import React, { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { styles } from './styles_login';
interface RegisterFormData {
  //nomeCompleto: string;
  email: string;
  senha: string;
}

interface LoginScreenProps {
  onLogin?: (data: RegisterFormData) => void | Promise<void>;
  onFazerCadastro?: () => void;
}

export default function LoginScreen({ onLogin, onFazerCadastro }: LoginScreenProps) {
  //const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    // if (!nomeCompleto.trim()) {
    //   newErrors.nomeCompleto = 'Nome completo é obrigatório';
    // }

    if (!email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!senha.trim()) {
      newErrors.senha = 'Senha é obrigatória';
    } else if (senha.length < 6) {
      newErrors.senha = 'A senha deve ter no mínimo 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      await onLogin?.({ email, senha });

      router.push('/cliente/home/home')

    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao fazer Login. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoIn}>in</Text>
          <Text style={styles.logoCharge}>charge</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>CLIENTE</Text>

          

          {/* Email */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, errors.email ? styles.inputError : null]}
              placeholder="Email"
              placeholderTextColor="#8FA8C8"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              returnKeyType="next"
            />
            {errors.email ? (
              <Text style={styles.errorText}>{errors.email}</Text>
            ) : null}
          </View>

          {/* Senha */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, errors.senha ? styles.inputError : null]}
              placeholder="Senha"
              placeholderTextColor="#8FA8C8"
              value={senha}
              onChangeText={(text) => {
                setSenha(text);
                if (errors.senha) setErrors((e) => ({ ...e, senha: undefined }));
              }}
              secureTextEntry
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={handleLogin}
            />
            {errors.senha ? (
              <Text style={styles.errorText}>{errors.senha}</Text>
            ) : null}
          </View>

          {/* Botão Login */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            activeOpacity={0.85}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Link Cadastrar */}
        <TouchableOpacity onPress={() => router.push('/usuario/cadastro/cadastro')} style={styles.loginLinkContainer}>
          <Text style={styles.loginText}>
            fazer <Text style={styles.loginLink}>CADASTRO</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

