
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    Pressable,
    ScrollView,
    Dimensions,
    ActivityIndicator,
    Linking,
    StatusBar,
    StyleSheet,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, AntDesign } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { estilosDetalhesClientes } from '@/src/globais/styles';

import {
    DEFAULT_RESTAURANT,
    formatCurrencyBRL,
    Props,
} from '../../globais/props';

import { Cores } from '../../globais/cores';
import Footer from '../componentes/footer';

import {
    getComercioPorId,
    getFotosComercio,
    comercio,
} from '../../bancoDeDados/lojas';

import {
    getProdutosPorComercio,
    produto,
} from '../../bancoDeDados/produtos';

import {
    comentario,
    getComentariosPorComercio,
    getQuantidadeAvaliacoes,
} from '@/src/bancoDeDados/avaliacoes';

const LARGURA_TELA = Dimensions.get('window').width;

interface StarRatingProps {
  rating: number;
  size?: number;
}

export function StarRating({ rating, size = 16 }: StarRatingProps) {
  const notaValida = Math.max(0, Math.min(5, Math.round(rating || 0)));

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, index) => {
        const preenchida = index < notaValida;

        // Se a estrela estiver no intervalo da nota, renderiza AntDesign
        if (preenchida) {
          return (
            <AntDesign
              key={index}
              name="star"
              size={size}
              color="#E5A23B"
            />
          );
        }

        // Se a estrela for vazia, renderiza Feather
        return (
          <Feather
            key={index}
            name="star"
            size={size}
            color="#D8D1CA"
          />
        );
      })}
    </View>
  );
}
function ProdutoCard({ item }: { item: produto }) {
    return (
        <View style={estilosDetalhesClientes.produtoCard}>
            <View style={estilosDetalhesClientes.produtoIcone}>
                <Feather
                    name="shopping-bag"
                    size={23}
                    color={Cores.Principal}
                />
            </View>

            <Text style={estilosDetalhesClientes.produtoCategoria} numberOfLines={1}>
                {item.categoria || 'Produto'}
            </Text>

            <Text style={estilosDetalhesClientes.produtoDescricao} numberOfLines={3}>
                {item.descricao}
            </Text>

            <View style={estilosDetalhesClientes.produtoLinhaPreco}>
                <Text style={estilosDetalhesClientes.produtoPreco}>
                    {formatCurrencyBRL(item.preco)}
                </Text>
            </View>
        </View>
    );
}

export default function TelaDetalhes({
    onTabChange,
}: Props) {
    const { id } = useLocalSearchParams<{ id: string }>();

    const [restaurant, setRestaurant] = useState<
        comercio | typeof DEFAULT_RESTAURANT
    >(DEFAULT_RESTAURANT);

    const [fotosCarrossel, setFotosCarrossel] = useState<string[]>([]);
    const [comentariosFiltrados, setComentariosFiltrados] = useState<comentario[]>([]);
    const [produtos, setProdutos] = useState<produto[]>([]);
    const [quantidadeAvaliacoes, setQuantidadeAvaliacoes] = useState(0);
    const [carregando, setCarregando] = useState(true);
    const [mostrarTodos, setMostrarTodos] = useState(false);
    const [fotoAtual, setFotoAtual] = useState(0);

    useEffect(() => {
        if (!id) {
            setCarregando(false);
            return;
        }

        let ativo = true;

        async function carregarDetalhes() {
            try {
                setCarregando(true);

                const [
                    comercioEncontrado,
                    fotosExtras,
                    comentarios,
                    listaProdutos,
                    quantidade,
                ] = await Promise.all([
                    getComercioPorId(id),
                    getFotosComercio(id),
                    getComentariosPorComercio(id),
                    getProdutosPorComercio(id),
                    getQuantidadeAvaliacoes(id),
                ]);

                if (!ativo) return;

                const comercioAtual =
                    comercioEncontrado ?? DEFAULT_RESTAURANT;

                setRestaurant(comercioAtual);

                const listaFotos: string[] = [];

                if (comercioAtual.imageUrl) {
                    listaFotos.push(comercioAtual.imageUrl);
                }

                fotosExtras.forEach((foto) => {
                    if (foto.url && !listaFotos.includes(foto.url)) {
                        listaFotos.push(foto.url);
                    }
                });

                setFotosCarrossel(listaFotos);
                setComentariosFiltrados(comentarios);
                setProdutos(listaProdutos);
                setQuantidadeAvaliacoes(quantidade);
                setFotoAtual(0);
            } catch (error) {
                console.error('Erro ao carregar detalhes do comércio:', error);

                if (ativo) {
                    Alert.alert(
                        'Não foi possível carregar',
                        'Ocorreu um erro ao buscar os dados deste comércio.'
                    );
                }
            } finally {
                if (ativo) {
                    setCarregando(false);
                }
            }
        }

        carregarDetalhes();

        return () => {
            ativo = false;
        };
    }, [id]);

    const abrirNoGoogleMaps = async (endereco?: string) => {
        if (!endereco) return;

        const url =
            `https://www.google.com/maps/search/?api=1&query=` +
            encodeURIComponent(endereco);

        try {
            await Linking.openURL(url);
        } catch {
            Alert.alert(
                'Erro',
                'Não foi possível abrir o endereço no mapa.'
            );
        }
    };

    const comentariosExibidos = mostrarTodos
        ? comentariosFiltrados
        : comentariosFiltrados.slice(0, 2);

    if (carregando) {
        return (
            <SafeAreaView style={estilosDetalhesClientes.tela} edges={['top', 'left', 'right']}>
                <StatusBar
                    barStyle="light-content"
                    backgroundColor={Cores.Principal}
                />

                <View style={estilosDetalhesClientes.carregando}>
                    <ActivityIndicator
                        size="large"
                        color={Cores.Principal}
                    />
                    <Text style={estilosDetalhesClientes.textoCarregando}>
                        Carregando comércio...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={estilosDetalhesClientes.tela} edges={['top', 'left', 'right']}>
            <StatusBar
                barStyle="light-content"
                backgroundColor={Cores.Principal}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={estilosDetalhesClientes.conteudo}
            >
                {/* Navegação superior */}
                <View style={estilosDetalhesClientes.topo}>
                    <Pressable
                        onPress={() => router.push('/cliente/home')}
                        style={estilosDetalhesClientes.botaoVoltar}
                        accessibilityLabel="Voltar para a página inicial"
                    >
                        <Feather
                            name="arrow-left"
                            size={22}
                            color={Cores.Principal}
                        />
                    </Pressable>

                    <Text style={estilosDetalhesClientes.topoTitulo}>
                        Detalhes do comércio
                    </Text>

                    <View style={estilosDetalhesClientes.espacadorTopo} />
                </View>

                {/* Fotos do comércio */}
                <View style={estilosDetalhesClientes.fotosContainer}>
                    {fotosCarrossel.length > 0 ? (
                        <>
                            <ScrollView
                                horizontal
                                pagingEnabled
                                showsHorizontalScrollIndicator={false}
                                onMomentumScrollEnd={(event) => {
                                    const indice = Math.round(
                                        event.nativeEvent.contentOffset.x /
                                            LARGURA_TELA
                                    );
                                    setFotoAtual(indice);
                                }}
                            >
                                {fotosCarrossel.map((foto, index) => (
                                    <Image
                                        key={`${foto}-${index}`}
                                        source={{ uri: foto }}
                                        style={estilosDetalhesClientes.fotoPrincipal}
                                        resizeMode="cover"
                                    />
                                ))}
                            </ScrollView>

                            {fotosCarrossel.length > 1 && (
                                <View style={estilosDetalhesClientes.indicadoresFotos}>
                                    {fotosCarrossel.map((_, index) => (
                                        <View
                                            key={index}
                                            style={[
                                                estilosDetalhesClientes.indicador,
                                                fotoAtual === index &&
                                                    estilosDetalhesClientes.indicadorAtivo,
                                            ]}
                                        />
                                    ))}
                                </View>
                            )}

                            {fotosCarrossel.length > 1 && (
                                <View style={estilosDetalhesClientes.contadorFotos}>
                                    <Feather
                                        name="image"
                                        size={12}
                                        color="#FFFFFF"
                                    />
                                    <Text style={estilosDetalhesClientes.textoContadorFotos}>
                                        {fotoAtual + 1}/{fotosCarrossel.length}
                                    </Text>
                                </View>
                            )}
                        </>
                    ) : (
                        <View style={estilosDetalhesClientes.semFoto}>
                            <Feather
                                name="image"
                                size={43}
                                color="#A9A19A"
                            />
                            <Text style={estilosDetalhesClientes.textoSemFoto}>
                                Nenhuma foto disponível
                            </Text>
                        </View>
                    )}
                </View>

                {/* Informações principais */}
                <View style={estilosDetalhesClientes.cardPrincipal}>
                    <View style={estilosDetalhesClientes.nomeERating}>
                        <View style={estilosDetalhesClientes.nomeContainer}>
                            <Text style={estilosDetalhesClientes.nomeComercio}>
                                {restaurant.name}
                            </Text>

                            <View style={estilosDetalhesClientes.etiquetaLocal}>
                                <Feather
                                    name="map-pin"
                                    size={12}
                                    color={Cores.Destaques}
                                />
                                <Text style={estilosDetalhesClientes.textoEtiqueta}>
                                    Comércio local
                                </Text>
                            </View>
                        </View>

                        <View style={estilosDetalhesClientes.notaContainer}>
                            <View style={estilosDetalhesClientes.notaLinha}>
                                <AntDesign
                                    name="star"
                                    size={19}
                                    color="#E5A23B"
                                />
                                <Text style={estilosDetalhesClientes.notaValor}>
                                    {Number(restaurant.rating || 0).toFixed(1)}
                                </Text>
                            </View>

                            <Text style={estilosDetalhesClientes.quantidadeNotas}>
                                {quantidadeAvaliacoes}{' '}
                                {quantidadeAvaliacoes === 1
                                    ? 'avaliação'
                                    : 'avaliações'}
                            </Text>
                        </View>
                    </View>

                    <View style={estilosDetalhesClientes.divisor} />

                    {restaurant.address ? (
                        <Pressable
                            onPress={() =>
                                abrirNoGoogleMaps(restaurant.address)
                            }
                            style={estilosDetalhesClientes.enderecoLinha}
                        >
                            <View style={estilosDetalhesClientes.iconeEndereco}>
                                <Feather
                                    name="map-pin"
                                    size={19}
                                    color={Cores.Destaques}
                                />
                            </View>

                            <View style={estilosDetalhesClientes.enderecoTextoContainer}>
                                <Text style={estilosDetalhesClientes.rotuloEndereco}>
                                    ENDEREÇO
                                </Text>
                                <Text style={estilosDetalhesClientes.textoEndereco}>
                                    {restaurant.address}
                                </Text>
                            </View>

                            <Feather
                                name="external-link"
                                size={18}
                                color={Cores.Principal}
                            />
                        </Pressable>
                    ) : (
                        <View style={estilosDetalhesClientes.enderecoLinha}>
                            <View style={estilosDetalhesClientes.iconeEndereco}>
                                <Feather
                                    name="map-pin"
                                    size={19}
                                    color={Cores.Principal}
                                />
                            </View>
                            <Text style={estilosDetalhesClientes.textoEndereco}>
                                Endereço não informado
                            </Text>
                        </View>
                    )}
                </View>

                {/* Botão de avaliação */}
                <Pressable
                    style={estilosDetalhesClientes.botaoAvaliar}
                    onPress={() =>
                        router.push({
                            pathname: '/cliente/avaliar',
                            params: {
                                id: String(id),
                                nome: restaurant.name,
                            },
                        })
                    }
                >
                    <Feather
                        name="star"
                        size={19}
                        color="#FFFFFF"
                    />

                    <Text style={estilosDetalhesClientes.textoBotaoAvaliar}>
                        Avaliar este comércio
                    </Text>

                    <Feather
                        name="arrow-up-right"
                        size={19}
                        color="#FFFFFF"
                    />
                </Pressable>

                {/* Gasto médio */}
                <View style={estilosDetalhesClientes.cardGasto}>
                    <View style={estilosDetalhesClientes.iconeGasto}>
                        <Feather
                            name="credit-card"
                            size={22}
                            color={Cores.Principal}
                        />
                    </View>

                    <View style={estilosDetalhesClientes.gastoTextoContainer}>
                        <Text style={estilosDetalhesClientes.gastoTitulo}>
                            Gasto médio por pessoa
                        </Text>

                        <Text style={estilosDetalhesClientes.gastoDescricao}>
                            Valor médio informado para este comércio
                        </Text>
                    </View>

                    <Text style={estilosDetalhesClientes.gastoValor}>
                        {formatCurrencyBRL(restaurant.averageSpend ?? 0)}
                    </Text>
                </View>

                {/* Produtos */}
                <View style={estilosDetalhesClientes.secao}>
                    <View style={estilosDetalhesClientes.cabecalhoSecao}>
                        <View>
                            <Text style={estilosDetalhesClientes.tituloSecao}>
                                Produtos e serviços
                            </Text>
                            <Text style={estilosDetalhesClientes.subtituloSecao}>
                                Conheça o que este comércio oferece
                            </Text>
                        </View>

                        {produtos.length > 0 && (
                            <Pressable
                                onPress={() =>
                                    router.push({
                                        pathname: '/cliente/produtos',
                                        params: {
                                            idComercio: String(id),
                                        },
                                    })
                                }
                                style={estilosDetalhesClientes.botaoVerTodos}
                            >
                                <Text style={estilosDetalhesClientes.textoVerTodos}>
                                    Ver todos
                                </Text>
                                <Feather
                                    name="chevron-right"
                                    size={15}
                                    color={Cores.Principal}
                                />
                            </Pressable>
                        )}
                    </View>

                    {produtos.length > 0 ? (
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={estilosDetalhesClientes.listaProdutos}
                        >
                            {produtos.slice(0, 5).map((item, index) => (
                                <View key={String(item.id ?? index)}>
                                    <ProdutoCard item={item} />
                                </View>
                            ))}

                            {produtos.length > 5 && (
                                <Pressable
                                    style={estilosDetalhesClientes.cardVerMais}
                                    onPress={() =>
                                        router.push({
                                            pathname: '/cliente/produtos',
                                            params: {
                                                idComercio: String(id),
                                            },
                                        })
                                    }
                                >
                                    <Feather
                                        name="arrow-right-circle"
                                        size={30}
                                        color={Cores.Principal}
                                    />
                                    <Text style={estilosDetalhesClientes.textoCardVerMais}>
                                        Ver todos os produtos
                                    </Text>
                                </Pressable>
                            )}
                        </ScrollView>
                    ) : (
                        <View style={estilosDetalhesClientes.estadoVazio}>
                            <Feather
                                name="shopping-bag"
                                size={27}
                                color="#A9A19A"
                            />
                            <Text style={estilosDetalhesClientes.textoEstadoVazio}>
                                Nenhum produto cadastrado por enquanto.
                            </Text>
                        </View>
                    )}
                </View>

                {/* Avaliações e comentários */}
                <View style={estilosDetalhesClientes.secao}>
                    <View style={estilosDetalhesClientes.cabecalhoSecao}>
                        <View>
                            <Text style={estilosDetalhesClientes.tituloSecao}>
                                Opinião dos clientes
                            </Text>
                            <Text style={estilosDetalhesClientes.subtituloSecao}>
                                Veja o que as pessoas estão dizendo
                            </Text>
                        </View>

                        <View style={estilosDetalhesClientes.resumoAvaliacoes}>
                            <AntDesign
                                name="star"
                                size={15}
                                color="#E5A23B"
                            />
                            <Text style={estilosDetalhesClientes.resumoNota}>
                                {Number(restaurant.rating || 0).toFixed(1)}
                            </Text>
                        </View>
                    </View>

                    {comentariosFiltrados.length === 0 ? (
                        <View style={estilosDetalhesClientes.estadoVazio}>
                            <View style={estilosDetalhesClientes.iconeSemComentario}>
                                <Feather
                                    name="message-circle"
                                    size={27}
                                    color={Cores.Principal}
                                />
                            </View>
                            <Text style={estilosDetalhesClientes.semComentarioTitulo}>
                                Seja o primeiro a comentar!
                            </Text>
                            <Text style={estilosDetalhesClientes.textoEstadoVazio}>
                                Sua opinião pode ajudar outras pessoas a
                                conhecer este comércio.
                            </Text>
                        </View>
                    ) : (
                        <View style={estilosDetalhesClientes.listaComentarios}>
                            {comentariosExibidos.map((item) => (
                                <View
                                    key={String(item.id)}
                                    style={estilosDetalhesClientes.cardComentario}
                                >
                                    <View style={estilosDetalhesClientes.topoComentario}>
                                        <View style={estilosDetalhesClientes.avatarComentario}>
                                            <Feather
                                                name="user"
                                                size={19}
                                                color={Cores.Principal}
                                            />
                                        </View>

                                        <View style={estilosDetalhesClientes.infoComentario}>
                                            <Text style={estilosDetalhesClientes.nomeAutor}>
                                                Cliente
                                            </Text>
                                            <StarRating
                                                rating={item.rating}
                                                size={14}
                                            />
                                        </View>

                                        <Text style={estilosDetalhesClientes.dataComentario}>
                                            {item.createdAt
                                                ? new Date(
                                                      item.createdAt
                                                  ).toLocaleDateString('pt-BR')
                                                : ''}
                                        </Text>
                                    </View>

                                    <Text style={estilosDetalhesClientes.textoComentario}>
                                        {item.texto || 'Sem comentário escrito.'}
                                    </Text>
                                </View>
                            ))}

                            {comentariosFiltrados.length > 2 && (
                                <Pressable
                                    onPress={() =>
                                        setMostrarTodos(!mostrarTodos)
                                    }
                                    style={estilosDetalhesClientes.botaoComentarios}
                                >
                                    <Text style={estilosDetalhesClientes.textoBotaoComentarios}>
                                        {mostrarTodos
                                            ? 'Mostrar menos'
                                            : `Ver todos os comentários (${comentariosFiltrados.length})`}
                                    </Text>

                                    <Feather
                                        name={
                                            mostrarTodos
                                                ? 'chevron-up'
                                                : 'chevron-down'
                                        }
                                        size={17}
                                        color={Cores.Destaques}
                                    />
                                </Pressable>
                            )}
                        </View>
                    )}
                </View>

                {/* Rodapé visual */}
                <View style={estilosDetalhesClientes.rodape}>
                    <Feather
                        name="heart"
                        size={14}
                        color={Cores.Destaques}
                    />
                    
                </View>
            </ScrollView>

            <Footer
                activeTab="home"
                onTabChange={onTabChange}
                tipoUser="cliente"
            />
        </SafeAreaView>
    );
}

