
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
    <SafeAreaView style={estilos.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FAF8F5"
      />

      <KeyboardAvoidingView
        style={estilos.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={estilos.scrollConteudo}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Identidade visual */}
          <View style={estilos.cabecalho}>

            <View style={estilos.nomeAplicativoContainer}>
              <Text style={estilos.nomeAplicativoIn}>
                In
              </Text>
              <Text style={estilos.nomeAplicativoCharge}>
                Charge
              </Text>
            </View>

            <View style={estilos.etiquetaCabral}>
              <Ionicons
                name="location"
                size={13}
                color={Cores.Destaques}
              />
              <Text style={estilos.textoCabral}>
                CABRAL · CONTAGEM
              </Text>
            </View>

            <Text style={estilos.subtituloCabecalho}>
              O comércio local mais perto de você.
            </Text>
          </View>

          {/* Cartão de login */}
          <View style={estilos.card}>
            <View style={estilos.tituloContainer}>
              <Text style={estilos.titulo}>
                Que bom ter você aqui!
              </Text>

              <Text style={estilos.subtitulo}>
                Entre na sua conta para continuar.
              </Text>
            </View>

            {/* E-mail */}
            <View style={estilos.campoContainer}>
              <Text style={estilos.label}>
                E-mail
              </Text>

              <View
                style={[
                  estilos.inputContainer,
                  errors.email && estilos.inputErro,
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={
                    errors.email
                      ? '#C0392B'
                      : '#91877E'
                  }
                />

                <TextInput
                  style={estilos.input}
                  placeholder="seuemail@exemplo.com"
                  placeholderTextColor="#AAA29A"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);

                    if (errors.email) {
                      setErrors((atual) => ({
                        ...atual,
                        email: undefined,
                      }));
                    }
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  textContentType="emailAddress"
                  returnKeyType="next"
                  editable={!loading}
                />
              </View>

              {errors.email ? (
                <Text style={estilos.textoErro}>
                  <Ionicons
                    name="alert-circle-outline"
                    size={13}
                  />{' '}
                  {errors.email}
                </Text>
              ) : null}
            </View>

            {/* Senha */}
            <View style={estilos.campoContainer}>
              <Text style={estilos.label}>
                Senha
              </Text>

              <View
                style={[
                  estilos.inputContainer,
                  errors.senha && estilos.inputErro,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={
                    errors.senha
                      ? '#C0392B'
                      : '#91877E'
                  }
                />

                <TextInput
                  style={estilos.input}
                  placeholder="Digite sua senha"
                  placeholderTextColor="#AAA29A"
                  value={senha}
                  onChangeText={(text) => {
                    setSenha(text);

                    if (errors.senha) {
                      setErrors((atual) => ({
                        ...atual,
                        senha: undefined,
                      }));
                    }
                  }}
                  secureTextEntry={!mostrarSenha}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="current-password"
                  textContentType="password"
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  editable={!loading}
                />

                <TouchableOpacity
                  onPress={() =>
                    setMostrarSenha(!mostrarSenha)
                  }
                  style={estilos.botaoOlho}
                  activeOpacity={0.7}
                  accessibilityLabel={
                    mostrarSenha
                      ? 'Ocultar senha'
                      : 'Mostrar senha'
                  }
                >
                  <Ionicons
                    name={
                      mostrarSenha
                        ? 'eye-off-outline'
                        : 'eye-outline'
                    }
                    size={21}
                    color="#91877E"
                  />
                </TouchableOpacity>
              </View>

              {errors.senha ? (
                <Text style={estilos.textoErro}>
                  <Ionicons
                    name="alert-circle-outline"
                    size={13}
                  />{' '}
                  {errors.senha}
                </Text>
              ) : null}
            </View>

            {/* Botão principal */}
            <TouchableOpacity
              style={[
                estilos.botaoLogin,
                loading && estilos.botaoDesabilitado,
              ]}
              onPress={handleLogin}
              activeOpacity={0.85}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={estilos.textoBotaoLogin}>
                    Entrar na minha conta
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={20}
                    color="#FFFFFF"
                  />
                </>
              )}
            </TouchableOpacity>

            {/* Cadastro */}
            <View style={estilos.divisorCadastro}>
              <View style={estilos.linhaDivisoria} />
              <Text style={estilos.textoOu}>
                OU
              </Text>
              <View style={estilos.linhaDivisoria} />
            </View>

            <View style={estilos.conviteCadastro}>
              <Text style={estilos.textoConvite}>
                Ainda não tem uma conta?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  router.push('/usuario/cadastro')
                }
                disabled={loading}
                activeOpacity={0.7}
              >
                <Text style={estilos.linkCadastro}>
                  Criar conta
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Acesso alternativo */}
          <View style={estilos.acessoAlternativo}>
            <Text style={estilos.tituloAlternativo}>
              OUTROS ACESSOS
            </Text>

            <View style={estilos.acessosLinha}>
              <TouchableOpacity
                style={estilos.botaoAlternativo}
                onPress={() =>
                  router.push('/cliente/home')
                }
                activeOpacity={0.75}
              >
                <Ionicons
                  name="person-outline"
                  size={19}
                  color={Cores.Principal}
                />
                <Text style={estilos.textoAlternativo}>
                  Cliente
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={estilos.botaoAlternativo}
                onPress={() =>
                  router.push('/comerciante/home')
                }
                activeOpacity={0.75}
              >
                <Ionicons
                  name="storefront-outline"
                  size={19}
                  color={Cores.Principal}
                />
                <Text style={estilos.textoAlternativo}>
                  Comerciante
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Rodapé */}
          <View style={estilos.rodape}>
            <Ionicons
              name="heart"
              size={13}
              color={Cores.Destaques}
            />

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },

  flex: {
    flex: 1,
  },

  scrollConteudo: {
    flexGrow: 1,
    paddingHorizontal: 23,
    paddingTop: 32,
    paddingBottom: 25,
    justifyContent: 'center',
  },

  cabecalho: {
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    width: 68,
    height: 68,
    borderRadius: 23,
    backgroundColor: Cores.Principal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 7,
    elevation: 4,
  },

  nomeAplicativoIn: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.7,
    color: Cores.Destaques,
  },
  nomeAplicativoCharge: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.7,
    color: Cores.Principal,
  },

  etiquetaCabral: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#F0E7DE',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 9,
  },

  textoCabral: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: Cores.Destaques,
  },

  subtituloCabecalho: {
    fontSize: 13,
    color: '#81776E',
    marginTop: 12,
    textAlign: 'center',
  },
  nomeAplicativoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    paddingHorizontal: 21,
    paddingVertical: 25,
    borderWidth: 1,
    borderColor: '#F0E9E2',
    shadowColor: '#514334',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },

  tituloContainer: {
    marginBottom: 25,
  },

  titulo: {
    fontSize: 23,
    fontWeight: '800',
    color: Cores.texto,
    marginBottom: 7,
  },

  subtitulo: {
    fontSize: 13,
    lineHeight: 20,
    color: '#89817A',
  },

  campoContainer: {
    marginBottom: 19,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: Cores.texto,
    marginBottom: 9,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    backgroundColor: '#FCFAF8',
    borderWidth: 1,
    borderColor: '#EAE2D9',
    borderRadius: 13,
    paddingHorizontal: 14,
    gap: 11,
  },

  inputErro: {
    borderColor: '#C0392B',
    backgroundColor: '#FFF9F8',
  },

  input: {
    flex: 1,
    minHeight: 52,
    fontSize: 14,
    color: Cores.texto,
    paddingVertical: 0,
  },

  botaoOlho: {
    width: 34,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoErro: {
    fontSize: 11,
    color: '#C0392B',
    marginTop: 7,
    lineHeight: 17,
  },

  botaoLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 55,
    borderRadius: 14,
    backgroundColor: Cores.Principal,
    paddingHorizontal: 18,
    marginTop: 5,
  },

  botaoDesabilitado: {
    opacity: 0.7,
  },

  textoBotaoLogin: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  divisorCadastro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 24,
    marginBottom: 20,
  },

  linhaDivisoria: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEE7E0',
  },

  textoOu: {
    fontSize: 10,
    fontWeight: '700',
    color: '#AAA29A',
    letterSpacing: 1,
  },

  conviteCadastro: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },

  textoConvite: {
    fontSize: 12,
    color: '#81776E',
  },

  linkCadastro: {
    fontSize: 13,
    fontWeight: '800',
    color: Cores.Destaques,
    textDecorationLine: 'underline',
  },

  acessoAlternativo: {
    marginTop: 26,
  },

  tituloAlternativo: {
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
    color: '#999087',
    marginBottom: 12,
  },

  acessosLinha: {
    flexDirection: 'row',
    gap: 12,
  },

  botaoAlternativo: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE2D9',
  },

  textoAlternativo: {
    fontSize: 12,
    fontWeight: '700',
    color: Cores.Principal,
  },

  rodape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 27,
  },

  textoRodape: {
    fontSize: 11,
    color: '#89817A',
  },
});
