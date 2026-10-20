
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StatusBar,
    Alert,
    ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { Props } from '../../globais/props';
import { Cores } from '../../globais/cores';
import { estilosPerfilCliente } from '@/src/globais/styles';

import Footer from '../componentes/footer';
import HeaderPadrao from '../componentes/header_padrao';
import { supabase } from '@/src/bancoDeDados/supabaseClient';



type ItemMenu = {
    chave: string;
    icone: keyof typeof Ionicons.glyphMap;
    texto: string;
    descricao: string;
    onPress: () => void;
    destrutivo?: boolean;
};

export default function TelaPerfil({
    onHelpPress,
    onTabChange,
}: Props) {
    const [nomeUsuario, setNomeUsuario] = useState('');

    useEffect(() => {
        const buscarUsuario = async () => {
            const { data, error } = await supabase.auth.getUser();

            if (error || !data.user) {
                console.log('Erro ao buscar usuário:', error);
                return;
            }

            const nome = data.user.user_metadata?.nome;

            setNomeUsuario(nome || 'Minha conta');
        };

        buscarUsuario();
    }, []);

    const handleComerciosAvaliados = () => {
        router.push('/cliente/visualizarAvaliacoes');
    };

    const handleEditarPerfil = () => {
        Alert.alert(
            'Editar perfil',
            'A tela de edição de perfil ainda não está disponível.'
        );
    };
 
    const handleAlterarSenha = () => {
        Alert.alert(
            'Alterar senha',
            'A funcionalidade de alteração de senha ainda não está disponível.'
        );
    };

    const handleSairDaConta = () => {
        Alert.alert(
            'Sair da conta',
            'Tem certeza de que deseja sair da sua conta?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Sair',
                    style: 'destructive',
                    onPress: async () => {
                        const { error } = await supabase.auth.signOut();

                        if (error) {
                            Alert.alert(
                                'Erro',
                                'Não foi possível sair da conta. Tente novamente.'
                            );
                            return;
                        }

                        router.replace('../../usuario/login');
                    },
                },
            ]
        );
    };

    const handleExcluirPerfil = () => {
        Alert.alert(
            'Excluir perfil',
            'Essa ação é permanente e não pode ser desfeita. Deseja continuar?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => {
                        Alert.alert(
                            'Funcionalidade indisponível',
                            'A exclusão de perfil ainda precisa ser implementada.'
                        );
                    },
                },
            ]
        );
    };

    const secoes: {
        titulo: string;
        subtitulo: string;
        itens: ItemMenu[];
    }[] = [
        {
            titulo: 'Minha atividade',
            subtitulo: 'Suas interações com o comércio local',
            itens: [
                {
                    chave: 'avaliados',
                    icone: 'star-outline',
                    texto: 'Comércios avaliados',
                    descricao: 'Veja as avaliações que você fez',
                    onPress: handleComerciosAvaliados,
                },
            ],
        },
        {
            titulo: 'Minha conta',
            subtitulo: 'Gerencie suas informações',
            itens: [
                {
                    chave: 'editar',
                    icone: 'person-outline',
                    texto: 'Editar perfil',
                    descricao: 'Atualize seus dados pessoais',
                    onPress: handleEditarPerfil,
                },
                {
                    chave: 'senha',
                    icone: 'lock-closed-outline',
                    texto: 'Alterar senha',
                    descricao: 'Mantenha sua conta protegida',
                    onPress: handleAlterarSenha,
                },
            ],
        },
    ];

    return (
        <SafeAreaView style={estilosPerfilCliente.safeArea} edges={['top', 'left', 'right']}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={Cores.Principal}
            />

            <HeaderPadrao
                titulo="Meu perfil"
                onHelpPress={onHelpPress}
            />

            <ScrollView
                style={estilosPerfilCliente.scroll}
                contentContainerStyle={estilosPerfilCliente.conteudo}
                showsVerticalScrollIndicator={false}
            >
                {/* Apresentação do perfil */}
                <View style={estilosPerfilCliente.perfilCard}>
                    <View style={estilosPerfilCliente.decoracaoSuperior} />

                    <View style={estilosPerfilCliente.avatarContainer}>
                        <View style={estilosPerfilCliente.avatar}>
                            <Ionicons
                                name="person"
                                size={43}
                                color={Cores.Principal}
                            />
                        </View>

                        <View style={estilosPerfilCliente.selo}>
                            <Ionicons
                                name="checkmark"
                                size={13}
                                color="#FFFFFF"
                            />
                        </View>
                    </View>

                    <Text style={estilosPerfilCliente.nomePerfil}>
                        {nomeUsuario || 'Minha conta'}
                    </Text>

                    <Text style={estilosPerfilCliente.descricaoPerfil}>
                        Explore, avalie e valorize os comércios do Cabral.
                    </Text>

                    <View style={estilosPerfilCliente.divisorPerfil} />

                    <View style={estilosPerfilCliente.mensagemLocal}>
                        <Ionicons
                            name="location-outline"
                            size={19}
                            color={Cores.Principal}
                        />
                        <Text style={estilosPerfilCliente.textoLocal}>
                            Conectado ao comércio local
                        </Text>
                    </View>
                </View>

                {/* Seções do menu */}
                {secoes.map((secao) => (
                    <View key={secao.titulo} style={estilosPerfilCliente.secao}>
                        <View style={estilosPerfilCliente.cabecalhoSecao}>
                            <Text style={estilosPerfilCliente.tituloSecao}>
                                {secao.titulo}
                            </Text>

                            <Text style={estilosPerfilCliente.subtituloSecao}>
                                {secao.subtitulo}
                            </Text>
                        </View>

                        <View style={estilosPerfilCliente.cardMenu}>
                            {secao.itens.map((item, index) => (
                                <React.Fragment key={item.chave}>
                                    {index > 0 && (
                                        <View style={estilosPerfilCliente.divisorItem} />
                                    )}

                                    <TouchableOpacity
                                        activeOpacity={0.7}
                                        onPress={item.onPress}
                                        style={estilosPerfilCliente.itemMenu}
                                    >
                                        <View
                                            style={[
                                                estilosPerfilCliente.iconeContainer,
                                                item.destrutivo &&
                                                    estilosPerfilCliente.iconeDestrutivo,
                                            ]}
                                        >
                                            <Ionicons
                                                name={item.icone}
                                                size={22}
                                                color={
                                                    item.destrutivo
                                                        ? '#B83B35'
                                                        : Cores.Principal
                                                }
                                            />
                                        </View>

                                        <View style={estilosPerfilCliente.textosItem}>
                                            <Text
                                                style={[
                                                    estilosPerfilCliente.textoItem,
                                                    item.destrutivo &&
                                                        estilosPerfilCliente.textoDestrutivo,
                                                ]}
                                            >
                                                {item.texto}
                                            </Text>

                                            <Text style={estilosPerfilCliente.descricaoItem}>
                                                {item.descricao}
                                            </Text>
                                        </View>

                                        <Ionicons
                                            name="chevron-forward"
                                            size={19}
                                            color="#A7A09A"
                                        />
                                    </TouchableOpacity>
                                </React.Fragment>
                            ))}
                        </View>
                    </View>
                ))}

                {/* Ações da conta */}
                <View style={estilosPerfilCliente.secao}>
                    <View style={estilosPerfilCliente.cabecalhoSecao}>
                        <Text style={estilosPerfilCliente.tituloSecao}>
                            Acesso e segurança
                        </Text>

                        <Text style={estilosPerfilCliente.subtituloSecao}>
                            Gerencie o acesso à sua conta
                        </Text>
                    </View>

                    <View style={estilosPerfilCliente.cardMenu}>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={handleSairDaConta}
                            style={estilosPerfilCliente.itemMenu}
                        >
                            <View style={estilosPerfilCliente.iconeContainer}>
                                <Ionicons
                                    name="log-out-outline"
                                    size={22}
                                    color={Cores.Principal}
                                />
                            </View>

                            <View style={estilosPerfilCliente.textosItem}>
                                <Text style={estilosPerfilCliente.textoItem}>
                                    Sair da conta
                                </Text>

                                <Text style={estilosPerfilCliente.descricaoItem}>
                                    Encerrar sua sessão neste dispositivo
                                </Text>
                            </View>

                            <Ionicons
                                name="chevron-forward"
                                size={19}
                                color="#A7A09A"
                            />
                        </TouchableOpacity>

                        <View style={estilosPerfilCliente.divisorItem} />

                        <TouchableOpacity
                            activeOpacity={0.7}
                            onPress={handleExcluirPerfil}
                            style={estilosPerfilCliente.itemMenu}
                        >
                            <View
                                style={[
                                    estilosPerfilCliente.iconeContainer,
                                    estilosPerfilCliente.iconeDestrutivo,
                                ]}
                            >
                                <Ionicons
                                    name="trash-outline"
                                    size={22}
                                    color="#B83B35"
                                />
                            </View>

                            <View style={estilosPerfilCliente.textosItem}>
                                <Text
                                    style={[
                                        estilosPerfilCliente.textoItem,
                                        estilosPerfilCliente.textoDestrutivo,
                                    ]}
                                >
                                    Excluir perfil
                                </Text>

                                <Text style={estilosPerfilCliente.descricaoItem}>
                                    Remover sua conta permanentemente
                                </Text>
                            </View>

                            <Ionicons
                                name="chevron-forward"
                                size={19}
                                color="#A7A09A"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={estilosPerfilCliente.rodape}>
                    <Ionicons
                        name="heart"
                        size={14}
                        color={Cores.Destaques}
                    />

                    <Text style={estilosPerfilCliente.textoRodape}>
                        InCharge: feito para valorizar o comércio do Cabral
                    </Text>

                    <Text style={estilosPerfilCliente.versao}>
                        Diego, Luísa e Sophia
                    </Text>
                </View>
            </ScrollView>

            <Footer
                onTabChange={onTabChange}
                activeTab="perfil"
                tipoUser="cliente"
            />
        </SafeAreaView>
    );
}

