
import React, { useState } from 'react';
import { router, Stack } from 'expo-router';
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
import { styles } from '../../globais/styles';
import { supabase } from '@/src/bancoDeDados/supabaseClient';
import { Ionicons } from '@expo/vector-icons';

interface RegisterFormData {
  nomeCompleto: string;
  email: string;
  senha: string;
  confirmarSenha: string;
}

interface RegisterScreenProps {
  onCadastrar?: (data: RegisterFormData) => void | Promise<void>;
}

export default function RegisterScreen({ onCadastrar }: RegisterScreenProps) {
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<RegisterFormData> & { confirmarSenha?: string }>({});
  const [mostrarSenha, setMostrarSenha] = useState(false);

  // Função pra achar erros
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

    if (!confirmarSenha.trim()) {
      newErrors.confirmarSenha = 'Confirme sua senha';
    } else if (confirmarSenha !== senha) {
      newErrors.confirmarSenha = 'As senhas não coincidem';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function handleCadastrar() {
    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const {
        data: { user, session },
        error,
      } = await supabase.auth.signUp({
        email: email.trim(),
        password: senha,
        options: {
          data: {
            nome: nomeCompleto.trim(),
          },
        },
      });

      if (error) {
        Alert.alert('Erro', error.message);
        return;
      }

      await onCadastrar?.({ nomeCompleto, email: email.trim(), senha, confirmarSenha });

      if (session) {
        router.replace('/usuario/escolher');
      } else {
        Alert.alert(
          'Confirme seu e-mail',
          'Sua conta foi criada! Confirme seu e-mail e depois faça login para escolher seu perfil.',
          [
            {
              text: 'OK',
              onPress: () => router.replace('/usuario/login'),
            },
          ]
        );
      }

    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao cadastrar. Tente novamente.');
    } finally {
      setLoading(false);
    }

  };



  return (
    <SafeAreaView style={styles.safeAreaCadastro}>

      <KeyboardAvoidingView
        style={styles.containerCadastro}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Logo */}
        <View style={styles.logoContainerCadastro}>
          <Text style={styles.logoChargeCadastro}>in</Text>
          <Text style={styles.logoInCadastro}>Charge</Text>
        </View>

        {/* Card */}
        <View style={styles.cardCadastro}>
          <Text style={styles.cardTitleCadastro}>FAZER CADASTRO</Text>

          {/* Nome Completo */}
          <View style={styles.inputWrapperCadastro}>
            <TextInput
              style={[styles.inputCadastro, errors.nomeCompleto ? styles.inputErrorCadastro : null]}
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
              <Text style={styles.errorTextCadastro}>{errors.nomeCompleto}</Text>
            ) : null}
          </View>

          {/* Email */}
          <View style={styles.inputWrapperCadastro}>
            <TextInput
              style={[styles.inputCadastro, errors.email ? styles.inputErrorCadastro : null]}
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
              <Text style={styles.errorTextCadastro}>{errors.email}</Text>
            ) : null}
          </View>

          {/* Senha */}
          <View style={styles.inputWrapperCadastro}>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[
                  styles.inputCadastro,
                  styles.passwordInput,
                  errors.senha ? styles.inputErrorCadastro : null
                ]}
                placeholder="Senha"
                placeholderTextColor="#8FA8C8"
                value={senha}
                onChangeText={(text) => {
                  setSenha(text);
                  if (errors.senha) {
                    setErrors((e) => ({ ...e, senha: undefined }));
                  }
                }}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
                returnKeyType="done"
                onSubmitEditing={handleCadastrar}
              />

              <TouchableOpacity
                onPress={() => setMostrarSenha(!mostrarSenha)}
                style={styles.passwordButton}
              >

                <Ionicons
                  name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                  size={22}
                  color="#8FA8C8"
                />
              </TouchableOpacity>
            </View>
            {errors.senha ? (
              <Text style={styles.errorTextCadastro}>{errors.senha}</Text>
            ) : null}
          </View>
          {/* Senha Confirmar*/}
          <View style={styles.inputWrapperCadastro}>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[
                  styles.inputCadastro,
                  styles.passwordInput,
                  errors.confirmarSenha ? styles.inputErrorCadastro : null
                ]}
                placeholder="Confirmar Senha"
                placeholderTextColor="#8FA8C8"
                value={confirmarSenha}
                onChangeText={(text) => {
                  setConfirmarSenha(text);
                  if (errors.confirmarSenha) {
                    setErrors((e) => ({ ...e, confirmarSenha: undefined }));
                  }
                }}
                secureTextEntry={!mostrarSenha}
                autoCapitalize="none"
                returnKeyType="done"
                onSubmitEditing={handleCadastrar}
              />

              <TouchableOpacity
                onPress={() => setMostrarSenha(!mostrarSenha)}
                style={styles.passwordButton}
              >

                <Ionicons
                  name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                  size={22}
                  color="#8FA8C8"
                />
              </TouchableOpacity>
            </View>
            {errors.confirmarSenha ? (
              <Text style={styles.errorTextCadastro}>{errors.confirmarSenha}</Text>
            ) : null}
          </View>
          {/* Botão Cadastrar */}
          <TouchableOpacity
            style={[styles.buttonCadastro, loading && styles.buttonDisabledCadastro]}
            onPress={handleCadastrar}
            activeOpacity={0.85}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonTextCadastro}>Cadastrar</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Link Login */}
        <TouchableOpacity
          onPress={() => router.replace('/usuario/login')}
          style={styles.loginLinkContainerCadastro}
        >
          <Text style={styles.loginTextCadastro}>
            fazer <Text style={styles.loginLinkCadastro}>LOGIN</Text>
          </Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>


    </SafeAreaView>
  );
}

