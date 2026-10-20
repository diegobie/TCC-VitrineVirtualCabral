import React, { useEffect, useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    View,
    Text,
    TouchableOpacity,
    StatusBar,
    Image,
    ActivityIndicator,
    Modal,
    ScrollView,
    Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { styles } from '../../globais/styles';
import { Cores } from '../../globais/cores';
import { Props } from '../../globais/props';

import {
    getComentariosComComercioPorCliente,
    comentarioComComercio,
} from '../../bancoDeDados/avaliacoes';

import Header from '../componentes/header';
import Footer from '../componentes/footer';
import { supabase } from '@/src/bancoDeDados/supabaseClient';

// ID do cliente logado (troque futuramente por auth.getUser())
const CLIENTE_ID = 1;

// Converte um Date -> "01-06-2024"
function formatarData(iso: string): string {
    const data = new Date(iso);
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    return `${dia}-${mes}-${ano}`;
}

// Renderiza as estrelinhas (1 a 5) de acordo com o rating
function Estrelas({ rating, tamanho = 16 }: { rating: Number; tamanho?: number }) {
    const notaArredondada = Math.round(Number(rating));
    return (
        <View style={{ flexDirection: 'row' }}>
            {[1, 2, 3, 4, 5].map((posicao) => (
                <Ionicons
                    key={posicao}
                    name={posicao <= notaArredondada ? 'star' : 'star-outline'}
                    size={tamanho}
                    color={Cores.amarelo}
                    style={{ marginRight: 2 }}
                />
            ))}
        </View>
    );
}

export default function TelaPerfil({
    onProfilePress,
    onHelpPress,
    onTabChange,
    activeTab,
}: Props) {
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [avaliacoes, setAvaliacoes] = useState<comentarioComComercio[]>([]);

    const [avaliacaoSelecionada, setAvaliacaoSelecionada] = useState<comentarioComComercio | null>(null);
    const [painelVisivel, setPainelVisivel] = useState(false);

const buscarAvaliacoesDoCliente = useCallback(async () => {
  try {
    setCarregando(true);
    setErro(null);

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError) throw authError;

    if (!user) {
      throw new Error('Você precisa estar logado para ver suas avaliações.');
    }

    const lista = await getComentariosComComercioPorCliente(user.id);

    setAvaliacoes(lista);
  } catch (e) {
    console.error('Erro ao carregar avaliações:', e);

    setErro(
      e instanceof Error
        ? e.message
        : 'Não foi possível carregar suas avaliações.'
    );
  } finally {
    setCarregando(false);
  }
}, []);

    useEffect(() => {
        buscarAvaliacoesDoCliente();
    }, [buscarAvaliacoesDoCliente]);

    function abrirPainel(avaliacao: comentarioComComercio) {
        setAvaliacaoSelecionada(avaliacao);
        setPainelVisivel(true);
    }

    function fecharPainel() {
        setPainelVisivel(false);
        setAvaliacaoSelecionada(null);
    }

    return (
        <SafeAreaView style={styles.safeAreaHome}>
            <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

            {/* <Header
                onProfilePress={onProfilePress}
                onHelpPress={onHelpPress}
            /> */}

            {carregando ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={Cores.Principal} />
                </View>
            ) : erro ? (
                <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: 'gray', textAlign: 'center', marginBottom: 12 }}>{erro}</Text>
                    <TouchableOpacity onPress={buscarAvaliacoesDoCliente} style={{ padding: 10 }}>
                        <Text style={{ color: Cores.Principal, fontWeight: '600' }}>Tentar novamente</Text>
                    </TouchableOpacity>
                </View>
            ) : avaliacoes.length === 0 ? (
                <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' }}>
                    <Ionicons name="star-outline" size={40} color="#ccc" style={{ marginBottom: 8 }} />
                    <Text style={{ color: 'gray', textAlign: 'center' }}>
                        Você ainda não avaliou nenhum comércio.
                    </Text>
                </View>
            ) : (
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
                    <Text style={{ fontSize: 18, fontWeight: '700', color: '#222', marginBottom: 16 }}>
                        Minhas avaliações
                    </Text>

                    {avaliacoes.map((avaliacao) => (
                        <TouchableOpacity
                            key={String(avaliacao.id)}
                            onPress={() => abrirPainel(avaliacao)}
                            activeOpacity={0.7}
                            style={{
                                backgroundColor: '#fff',
                                borderRadius: 12,
                                padding: 14,
                                marginBottom: 12,
                                shadowColor: '#000',
                                shadowOpacity: 0.08,
                                shadowRadius: 6,
                                shadowOffset: { width: 0, height: 2 },
                                elevation: 2,
                            }}
                        >
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={{ fontSize: 15, fontWeight: '600', color: '#222', flexShrink: 1 }}>
                                    {avaliacao.comercioNome}
                                </Text>
                                <Text style={{ fontSize: 12, color: 'gray' }}>
                                    {formatarData(avaliacao.createdAt)}
                                </Text>
                            </View>

                            <View style={{ marginTop: 8 }}>
                                <Estrelas rating={avaliacao.rating} />
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            )}

            {/* Painel com detalhes da avaliação */}
            <Modal
                visible={painelVisivel}
                transparent
                animationType="slide"
                onRequestClose={fecharPainel}
            >
                <Pressable
                    style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }}
                    onPress={fecharPainel}
                >
                    <Pressable
                        onPress={() => {}} // evita fechar ao tocar dentro do painel
                        style={{
                            marginTop: 60,
                            marginHorizontal: 16,
                            backgroundColor: '#fff',
                            borderRadius: 16,
                            padding: 20,
                            shadowColor: '#000',
                            shadowOpacity: 0.2,
                            shadowRadius: 10,
                            shadowOffset: { width: 0, height: 4 },
                            elevation: 6,
                        }}
                    >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Text style={{ fontSize: 17, fontWeight: '700', color: '#222', flexShrink: 1 }}>
                                {avaliacaoSelecionada?.comercioNome}
                            </Text>
                            <TouchableOpacity onPress={fecharPainel}>
                                <Ionicons name="close" size={22} color="gray" />
                            </TouchableOpacity>
                        </View>

                        {avaliacaoSelecionada && (
                            <>
                                <Text style={{ fontSize: 12, color: 'gray', marginTop: 4 }}>
                                    {formatarData(avaliacaoSelecionada.createdAt)}
                                </Text>

                                <View style={{ marginTop: 10 }}>
                                    <Estrelas rating={avaliacaoSelecionada.rating} tamanho={20} />
                                </View>

                                <Text style={{ fontSize: 14, color: '#444', marginTop: 14, lineHeight: 20 }}>
                                    {String(avaliacaoSelecionada.texto)}
                                </Text>
                            </>
                        )}
                    </Pressable>
                </Pressable>
            </Modal>

            <Footer onTabChange={onTabChange} activeTab="perfil" 
            tipoUser='cliente'/>
        </SafeAreaView>
    );
}