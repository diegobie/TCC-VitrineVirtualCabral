
import React, { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { supabase } from '@/src/bancoDeDados/supabaseClient';
import { styles } from '../../globais/styles';

interface LoginFormData {
  email: string;
  senha: string;
}

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<
    Partial<LoginFormData>
  >({});
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<LoginFormData> = {};

    if (!email.trim()) {
      newErrors.email = 'O e-mail é obrigatório.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      newErrors.email = 'Digite um e-mail válido.';
    }

    if (!senha) {
      newErrors.senha = 'A senha é obrigatória.';
    } else if (senha.length < 6) {
      newErrors.senha =
        'A senha deve ter no mínimo 6 caracteres.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  async function handleLogin() {
  if (loading || !validate()) {
    return;
  }

  setLoading(true);

  try {
    // 1. Fazer login
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    });

    if (error) {
      if (error.message.toLowerCase().includes('invalid login')) {
        setErrors({
          senha: 'E-mail ou senha incorretos.',
        });
      } else {
        setErrors({
          senha: error.message,
        });
      }

      return;
    }

    const user = data.user;

    if (!user) {
      setErrors({
        senha: 'Não foi possível identificar o usuário.',
      });
      return;
    }

    // 2. Buscar o tipo de usuário no banco
    const { data: perfil, error: perfilError } = await supabase
      .from('usuarios')
      .select('tipo_usuario')
      .eq('id', user.id)
      .maybeSingle();

    if (perfilError) {
      console.error('Erro ao consultar perfil:', perfilError);

      setErrors({
        senha: 'Não foi possível verificar seu tipo de usuário.',
      });

      return;
    }

    // 3. Se ainda não escolheu o tipo, ir para a tela de escolha
    if (!perfil || !perfil.tipo_usuario) {
      router.replace('/usuario/escolher');
      return;
    }

    // 4. Redirecionar de acordo com o tipo salvo
    if (perfil.tipo_usuario === 'cliente') {
      router.replace('/cliente/home');
    } else if (perfil.tipo_usuario === 'comerciante') {
      router.replace('/comerciante/home');
    } else {
      setErrors({
        senha: 'Tipo de usuário inválido. Entre em contato com o suporte.',
      });
    }
  } catch (error) {
    console.error('Erro no login:', error);

    setErrors({
      senha: 'Não foi possível entrar. Tente novamente.',
    });
  } finally {
    setLoading(false);
  }
}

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
          <Text style={styles.cardTitleCadastro}>FAZER LOGIN</Text>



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
                onSubmitEditing={handleLogin}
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
              <Text style={styles.errorTextCadastro}>
                {errors.senha}
              </Text>
            ) : null}
          </View>
          {/* Botão Login */}
          <TouchableOpacity
            style={[styles.buttonCadastro, loading && styles.buttonDisabledCadastro]}
            onPress={handleLogin}
            activeOpacity={0.85}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonTextCadastro}>Login</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Link Cadastrar */}
        <TouchableOpacity onPress={() => router.push('/usuario/cadastro')} style={styles.loginLinkContainerCadastro}>
          <Text style={styles.loginTextCadastro}>
            fazer <Text style={styles.loginLinkCadastro}>CADASTRO</Text>
          </Text>
        </TouchableOpacity>

        {/* link pagina de comerciante */}
        <TouchableOpacity onPress={() => router.push('/comerciante/home')} style={styles.loginLinkContainerCadastro}>
          <Text style={styles.loginTextCadastro}>
             <Text style={styles.loginLinkCadastro}>COMERCIANTE</Text>
          </Text>
        </TouchableOpacity>
        {/* link pagina de cliente */}
        <TouchableOpacity onPress={() => router.push('/cliente/home')} style={styles.loginLinkContainerCadastro}>
          <Text style={styles.loginTextCadastro}>
             <Text style={styles.loginLinkCadastro}>CLIENTE</Text>
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>


  );
}