
import React, { useState } from 'react';
import { router, Stack } from 'expo-router';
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
import { styles } from '../../globais/styles';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '@/src/bancoDeDados/supabaseClient';


interface RegisterFormData {
  email: string;
  senha: string;
}


export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<RegisterFormData> = {};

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

  async function handleLogin (){
   
    if (!validate()){
      return;
    } 

    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: senha });

      if (error) {
        Alert.alert('Erro', error.message);
        return;
      }else{
        Alert.alert('Sucesso', 'Login realizado!');
        router.push('/cliente/home');
      }

    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao fazer login. Tente novamente.');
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

