
import React, { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { styles } from './styles_cadastro';
interface RegisterFormData {
  nomeCompleto: string;
  email: string;
  senha: string;
}

interface RegisterScreenProps {
  onCadastrar?: (data: RegisterFormData) => void | Promise<void>;
}

export default function RegisterScreen({ onCadastrar}: RegisterScreenProps) {
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

    if (!nomeCompleto.trim()) {
      newErrors.nomeCompleto = 'Nome completo é obrigatório';
    }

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

  const handleCadastrar = async () => {
    if (!validate()) return;

    // setLoading(true);
    // try {
    //   await onCadastrar?.({ nomeCompleto, email, senha });
    // } catch (error) {
    //   Alert.alert('Erro', 'Ocorreu um erro ao cadastrar. Tente novamente.');
    // } finally {
    //   setLoading(false);
    // }

    Alert.alert('Sucesso', 'Cadastro realizado!');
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

          {/* Nome Completo */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, errors.nomeCompleto ? styles.inputError : null]}
              placeholder="Nome completo"
              placeholderTextColor="#8FA8C8"
              value={nomeCompleto}
              onChangeText={(text) => {
                setNomeCompleto(text);
                if (errors.nomeCompleto) setErrors((e) => ({ ...e, nomeCompleto: undefined }));
              }}
              autoCapitalize="words"
              returnKeyType="next"
            />
            {errors.nomeCompleto ? (
              <Text style={styles.errorText}>{errors.nomeCompleto}</Text>
            ) : null}
          </View>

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
              onSubmitEditing={handleCadastrar}
            />
            {errors.senha ? (
              <Text style={styles.errorText}>{errors.senha}</Text>
            ) : null}
          </View>

          {/* Botão Cadastrar */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleCadastrar}
            activeOpacity={0.85}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>cadastrar</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Link Login */}
        <TouchableOpacity
          onPress={() => router.replace('/usuario/login/login')}
          style={styles.loginLinkContainer}
        >
          <Text style={styles.loginText}>
            fazer <Text style={styles.loginLink}>LOGIN</Text>
          </Text>
        </TouchableOpacity>
        
      </KeyboardAvoidingView>

      
    </SafeAreaView>
  );
}

