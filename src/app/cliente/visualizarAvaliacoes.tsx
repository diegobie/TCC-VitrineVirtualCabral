import React, { useEffect, useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    View,
    Text,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
    Modal,
    ScrollView,
    Pressable,
    StyleSheet,
} from 'react-native';
import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';

import { estilosDetalhesClientes, styles } from '../../globais/styles';
import { Cores } from '../../globais/cores';
import { Props, formatCurrencyBRL } from '../../globais/props';

import {
    getComentariosComComercioPorCliente,
    comentarioComComercio,
} from '../../bancoDeDados/avaliacoes';

import Footer from '../componentes/footer';
import HeaderPadrao from '../componentes/header_padrao';
import { supabase } from '@/src/bancoDeDados/supabaseClient';
import { router } from 'expo-router';

// "2026-07-23T14:29:03+00:00" -> "23/07/2026"
function formatarData(iso: string): string {
    return new Date(iso).toLocaleDateString('pt-BR');
}

// Mesmas estrelas da tela de detalhes do comércio
function Estrelas({ rating, tamanho = 16 }: { rating: number; tamanho?: number }) {
    const nota = Math.round(Number(rating));
    return (
        <View style={{ flexDirection: 'row', gap: 2 }}>
            {[1, 2, 3, 4, 5].map((posicao) => (
                <AntDesign
                    key={posicao}
                    name="star"
                    size={tamanho}
                    color={posicao <= nota ? Cores.amarelo : Cores.cinza}
                />
            ))}
        </View>
    );
}

export default function TelaPerfil({ onHelpPress, onTabChange }: Props) {
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [avaliacoes, setAvaliacoes] = useState<comentarioComComercio[]>([]);

    const [avaliacaoSelecionada, setAvaliacaoSelecionada] = useState<comentarioComComercio | null>(null);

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

    return (
        <SafeAreaView style={styles.safeAreaHome}>
            <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />
            

            <HeaderPadrao titulo="Perfil" onHelpPress={onHelpPress} />
            <Pressable
                                    onPress={() => router.push('/cliente/visualizarAvaliacoes')}
                                    style={estilosDetalhesClientes.botaoVoltar}
                                    accessibilityLabel="Voltar para a página inicial"
                                >
                                    <Feather
                                        name="arrow-left"
                                        size={22}
                                        color={Cores.Principal}
                                    />
                                </Pressable>
            
            {carregando ? (
                <View style={estilos.centro}>
                    <ActivityIndicator size="large" color={Cores.Principal} />
                </View>
            ) : erro ? (
                <View style={estilos.centro}>
                    <Text style={estilos.vazioTexto}>{erro}</Text>
                    <TouchableOpacity onPress={buscarAvaliacoesDoCliente} style={estilos.botaoTentar}>
                        <Text style={estilos.botaoTentarTexto}>Tentar novamente</Text>
                    </TouchableOpacity>
                </View>
            ) : avaliacoes.length === 0 ? (
                <View style={estilos.centro}>
                    <Ionicons name="star-outline" size={40} color="#CCC" style={{ marginBottom: 8 }} />
                    <Text style={estilos.vazioTexto}>
                        Você ainda não avaliou nenhum comércio.
                    </Text>
                </View>
            ) : (
                <ScrollView style={estilos.lista} contentContainerStyle={estilos.listaConteudo}>
                    <Text style={estilos.titulo}>Minhas avaliações</Text>

                    {avaliacoes.map((avaliacao) => (
                        <Pressable
                            key={String(avaliacao.id)}
                            onPress={() => setAvaliacaoSelecionada(avaliacao)}
                            style={({ pressed }) => [estilos.card, pressed && { opacity: 0.85 }]}
                        >
                            <View style={estilos.cardTopo}>
                                <Text style={estilos.cardNome} numberOfLines={1}>
                                    {avaliacao.comercioNome}
                                </Text>
                                <Text style={estilos.cardData}>{formatarData(avaliacao.createdAt)}</Text>
                            </View>

                            <Estrelas rating={avaliacao.rating} />

                            {avaliacao.texto ? (
                                <Text style={estilos.cardTexto} numberOfLines={2}>
                                    {avaliacao.texto}
                                </Text>
                            ) : null}
                        </Pressable>
                    ))}
                </ScrollView>
            )}

            {/* Detalhes da avaliação, no mesmo formato do modal de anúncio */}
            <Modal
                visible={avaliacaoSelecionada !== null}
                transparent
                animationType="fade"
                onRequestClose={() => setAvaliacaoSelecionada(null)}
            >
                <Pressable style={estilos.overlay} onPress={() => setAvaliacaoSelecionada(null)}>
                    <Pressable style={estilos.modalCard} onPress={(e) => e.stopPropagation()}>
                        {avaliacaoSelecionada && (
                            <>
                                <ScrollView showsVerticalScrollIndicator={false}>
                                    <Text style={estilos.modalNome}>{avaliacaoSelecionada.comercioNome}</Text>
                                    <Text style={estilos.modalData}>
                                        {formatarData(avaliacaoSelecionada.createdAt)}
                                    </Text>

                                    <View style={estilos.modalEstrelas}>
                                        <Estrelas rating={avaliacaoSelecionada.rating} tamanho={22} />
                                    </View>

                                    <Text style={estilos.modalTexto}>
                                        {avaliacaoSelecionada.texto
                                            ? avaliacaoSelecionada.texto
                                            : 'Sem comentário escrito.'}
                                    </Text>

                                    {avaliacaoSelecionada.gasto != null && (
                                        <Text style={estilos.modalGasto}>
                                            Gasto informado: {formatCurrencyBRL(avaliacaoSelecionada.gasto)}
                                        </Text>
                                    )}
                                </ScrollView>

                                <TouchableOpacity
                                    style={estilos.modalFechar}
                                    onPress={() => setAvaliacaoSelecionada(null)}
                                >
                                    <Text style={estilos.modalFecharTexto}>Fechar</Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </Pressable>
                </Pressable>
            </Modal>

            <Footer onTabChange={onTabChange} activeTab="perfil" tipoUser="cliente" />
        </SafeAreaView>
    );
}

const estilos = StyleSheet.create({
    centro: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    lista: {
        flex: 1,
    },
    listaConteudo: {
        padding: 16,
        paddingBottom: 24,
        gap: 12,
    },
    titulo: {
        fontSize: 16,
        fontWeight: '700',
        color: '#241713',
        marginBottom: 2,
    },
    card: {
        backgroundColor: Cores.branco,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#EEE',
        padding: 14,
        gap: 8,
    },
    cardTopo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    cardNome: {
        fontSize: 15,
        fontWeight: '700',
        color: '#241713',
        flexShrink: 1,
    },
    cardData: {
        fontSize: 11,
        color: '#8A8A8A',
    },
    cardTexto: {
        fontSize: 13,
        color: '#444',
        lineHeight: 19,
    },
    vazioTexto: {
        color: 'gray',
        textAlign: 'center',
        lineHeight: 20,
    },
    botaoTentar: {
        marginTop: 12,
        borderWidth: 1,
        borderColor: Cores.Principal,
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 18,
    },
    botaoTentarTexto: {
        color: Cores.Principal,
        fontWeight: '700',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalCard: {
        width: '85%',
        maxHeight: '80%',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
    },
    modalNome: {
        fontSize: 18,
        fontWeight: '700',
        color: '#241713',
    },
    modalData: {
        fontSize: 12,
        color: '#8A8A8A',
        marginTop: 4,
    },
    modalEstrelas: {
        marginTop: 10,
    },
    modalTexto: {
        fontSize: 14,
        color: '#444',
        lineHeight: 20,
        marginTop: 14,
    },
    modalGasto: {
        fontSize: 12,
        color: '#8A8A8A',
        marginTop: 12,
    },
    modalFechar: {
        marginTop: 16,
        backgroundColor: Cores.Principal,
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: 'center',
    },
    modalFecharTexto: {
        color: '#fff',
        fontWeight: 'bold',
    },
});