import React, { useEffect, useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    View,
    Text,
    TouchableOpacity,
    StatusBar,
    Image,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { styles } from '../../styles';
import { Cores } from '../../globais/cores';
import { Props } from '../../globais/props';

//import { supabase } from '../../../bancoDeDados/supabase'; // ajuste o caminho conforme seu projeto

import Header from '../../componentes/header';
import Footer from '../../componentes/footer';



/*type UsuarioPerfil = {
    id: string;
    nome: string;
    fotoUrl: string | null;
};
*/
export default function TelaPerfil({
    onProfilePress,
    onHelpPress,
    onTabChange,
    activeTab,
}: Props) {
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);/*
    const [usuario, setUsuario] = useState<UsuarioPerfil | null>(null);
    

    const buscarUsuarioLogado = useCallback(async () => {
        try {
            setCarregando(true);
            setErro(null);

            const { data: authData, error: authError } = await supabase.auth.getUser();
            if (authError || !authData?.user) {
                throw new Error('Não foi possível identificar o usuário logado.');
            }

            const { data, error } = await supabase
                .from('usuarios')
                .select('id, nome, foto_url')
                .eq('id', authData.user.id)
                .single();

            if (error || !data) {
                throw new Error('Não foi possível carregar os dados do perfil.');
            }

            setUsuario({
                id: data.id,
                nome: data.nome,
                fotoUrl: data.foto_url,
            });
        } catch (e) {
            setErro(e instanceof Error ? e.message : 'Erro ao carregar perfil.');
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        buscarUsuarioLogado();
    }, [buscarUsuarioLogado]);*/

    const handleComerciosAvaliados = () => {
        router.push('../perfil/visualizarAvaliacoes');
    };

    const handleEditarPerfil = () => {
        //router.push('/perfil/editar');
    };

    const handleAlterarSenha = () => {
        //router.push('/perfil/senha');
    };

    const handleSairDaConta = () => {
        Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Sair',
                style: 'destructive',
                // onPress: async () => {
                //     await supabase.auth.signOut();
                //     //router.replace('/login');
                // },
            },
        ]);
    };

    const handleExcluirPerfil = () => {
        Alert.alert(
            'Excluir perfil',
            'Essa ação é permanente e não pode ser desfeita. Deseja continuar?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    /*onPress: async () => {
                        try {
                            if (!usuario) return;
                            const { error } = await supabase
                                .from('usuarios')
                                .delete()
                                .eq('id', usuario.id);
                            if (error) throw error;

                            await supabase.auth.signOut();
                            //router.replace('/login');
                        } catch (e) {
                            Alert.alert('Erro', 'Não foi possível excluir o perfil. Tente novamente.');
                        }
                    },*/
                },
            ]
        );
    };

    type ItemMenu = {
        chave: string;
        icone: keyof typeof Ionicons.glyphMap;
        texto: string;
        onPress: () => void;
        destrutivo?: boolean;
    };

    const secoes: { titulo: string; itens: ItemMenu[] }[] = [
        {
            titulo: 'Minha atividade',
            itens: [
                { chave: 'avaliados', icone: 'star', texto: 'Comércios avaliados', onPress: handleComerciosAvaliados },
            ],
        },
        {
            titulo: 'Minha conta',
            itens: [
                { chave: 'editar', icone: 'pencil', texto: 'Editar perfil', onPress: handleEditarPerfil },
                { chave: 'senha', icone: 'lock-closed', texto: 'Alterar senha', onPress: handleAlterarSenha },
            ],
        },
        {
            titulo: 'Conta',
            itens: [
                { chave: 'sair', icone: 'log-out', texto: 'Sair da conta', onPress: handleSairDaConta },
                { chave: 'excluir', icone: 'trash', texto: 'Excluir perfil', onPress: handleExcluirPerfil, destrutivo: true },
            ],
        },
    ];

    return (
        <SafeAreaView style={styles.safeAreaHome}>
            <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

            <Header
                onProfilePress={onProfilePress}
                onHelpPress={onHelpPress}
            />

            {carregando ? (
                <View style={{ flex: 1 }}>
                    <View style={{ alignItems: 'center', paddingVertical: 35 }}>
                        <Image
                            // source={
                            //     // usuario?.fotoUrl
                            //     //     ? { uri: usuario.fotoUrl }
                            //     //     : require('../../../assets/imagens/avatar-padrao.png') // ajuste o caminho do avatar padrão
                            // }
                            style={{
                                width: 100,
                                height: 100,
                                borderRadius: 48,
                                backgroundColor: Cores.Destaques,
                            }}
                            resizeMode="cover"
                        />
                        <Text style={{ fontSize: 25, fontWeight: '700', marginTop: 15 }}>
                            {/* {usuario?.nome ?? 'Usuário'} */}
                            User Name
                        </Text>
                    </View>

                    {secoes.map((secao) => (
                        <View key={secao.titulo} style={{ marginBottom: 20, paddingHorizontal: 20, borderBottomWidth: 1,
                                        borderBottomColor: '#fff8f8'}}>
                            <Text style={styles.cardNameHome}>
                                {secao.titulo}
                            </Text>

                            {secao.itens.map((item) => (
                                <TouchableOpacity
                                    key={item.chave}
                                    onPress={item.onPress}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingVertical: 14,
                                        
                                    }}
                                >
                                    <Ionicons
                                        name={item.icone}
                                        size={25}
                                        color={item.destrutivo ? Cores.Destaques: Cores.Principal}
                                        style={{ marginRight: 12 }}
                                    />
                                    <Text
                                        style={{
                                            fontSize: 17,
                                            color: item.destrutivo ? Cores.Destaques : Cores.texto,
                                        }}
                                    >
                                        {item.texto}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ))}
                </View>
            ) : erro ? (
                <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: 'gray', textAlign: 'center', marginBottom: 12 }}>{erro}</Text>
                    <TouchableOpacity /*onPress={buscarUsuarioLogado}*/ style={{ padding: 10 }}>
                        <Text style={{ color: Cores.Principal, fontWeight: '600' }}>Tentar novamente</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={{ flex: 1 }}>
                    <View style={{ alignItems: 'center', paddingVertical: 24 }}>
                        <Image
                            // source={
                            //     // usuario?.fotoUrl
                            //     //     ? { uri: usuario.fotoUrl }
                            //     //     : require('../../../assets/imagens/avatar-padrao.png') // ajuste o caminho do avatar padrão
                            // }
                            style={{
                                width: 96,
                                height: 96,
                                borderRadius: 48,
                                backgroundColor: '#eee',
                            }}
                            resizeMode="cover"
                        />
                        <Text style={{ fontSize: 18, fontWeight: '700', marginTop: 12 }}>
                            {/* {usuario?.nome ?? 'Usuário'} */}
                            Sophia
                        </Text>
                    </View>

                    {secoes.map((secao) => (
                        <View key={secao.titulo} style={{ marginBottom: 20, paddingHorizontal: 20 }}>
                            <Text style={{ fontSize: 13, fontWeight: '600', color: 'gray', marginBottom: 8 }}>
                                {secao.titulo}
                            </Text>

                            {secao.itens.map((item) => (
                                <TouchableOpacity
                                    key={item.chave}
                                    onPress={item.onPress}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingVertical: 14,
                                        borderBottomWidth: 1,
                                        borderBottomColor: '#eee',
                                    }}
                                >
                                    <Ionicons
                                        name={item.icone}
                                        size={20}
                                        color={item.destrutivo ? Cores.Destaques : Cores.Principal}
                                        style={{ marginRight: 12 }}
                                    />
                                    <Text
                                        style={{
                                            fontSize: 15,
                                            color: item.destrutivo ? Cores.Destaques : Cores.Principal,
                                        }}
                                    >
                                        {item.texto}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ))}
                </View>
            )}

            <Footer onTabChange={onTabChange} activeTab="perfil" />
        </SafeAreaView>
    );

}