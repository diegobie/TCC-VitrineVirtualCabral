import React, {
  memo,
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  Pressable,
  FlatList,
  StatusBar,
  Image,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { Props } from '../../globais/props';
import { estilosHome } from '@/src/globais/styles';

import {
  getComercios,
  getCategorias,
  categoria,
  comercio,
} from '../../bancoDeDados/lojas';

import { getQuantidadeAvaliacoesPorComercio } from '../../bancoDeDados/avaliacoes';

import Header from '../componentes/header';
import Footer from '../componentes/footer';
import FiltroModal from '../componentes/FIltroModal';

/* ---------- Estrelas ---------- */

const Stars = memo(function Stars({
  rating,
}: {
  rating: number;
}) {
  const nota = Math.max(0, Math.min(5, Math.round(rating || 0)));

  return (
    <View style={estilosHome.estrelasLinha}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Feather
          key={index}
          name="star"
          size={13}
          color={index < nota ? '#E5A23B' : '#D8D1CA'}
          style={index < nota ? estilosHome.estrelaPreenchida : undefined}
        />
      ))}
    </View>
  );
});

/* ---------- Card de comércio ---------- */

interface ComercioCardProps {
  item: comercio;
  quantidadeAvaliacoes: number;
}

const ComercioCard = memo(function ComercioCard({
  item,
  quantidadeAvaliacoes,
}: ComercioCardProps) {
  const abrirDetalhes = useCallback(() => {
    router.push({
      pathname: '/cliente/detalhes',
      params: { id: String(item.id) },
    });
  }, [item.id]);

  return (
    <Pressable
      style={({ pressed }) => [
        estilosHome.card,
        pressed && estilosHome.cardPressionado,
      ]}
      onPress={abrirDetalhes}
    >
      <View style={estilosHome.imagemContainer}>
        <Image
          source={item.image}
          style={estilosHome.imagemCard}
          resizeMode="cover"
        />
      </View>

      <View style={estilosHome.corpoCard}>
        <Text style={estilosHome.nomeCard} numberOfLines={2}>
          {item.name}
        </Text>

        {!!item.category && (
          <View style={estilosHome.categoriaLinha}>
            <Feather
              name="tag"
              size={11}
              color={Cores.Principal}
            />
            <Text style={estilosHome.categoriaTexto} numberOfLines={1}>
              {item.category}
            </Text>
          </View>
        )}

        <View style={estilosHome.avaliacaoLinha}>
          <Stars rating={item.rating} />

          <Text style={estilosHome.notaTexto}>
            {Number(item.rating || 0).toFixed(1)}
          </Text>

          <Text style={estilosHome.quantidadeAvaliacoes}>
            ({quantidadeAvaliacoes})
          </Text>
        </View>

        <View style={estilosHome.rodapeCard}>
          <Text style={estilosHome.avaliacoesLegenda}>
            {quantidadeAvaliacoes === 1
              ? '1 avaliação'
              : `${quantidadeAvaliacoes} avaliações`}
          </Text>

          <View style={estilosHome.iconeAbrir}>
            <Feather
              name="arrow-up-right"
              size={15}
              color={Cores.Principal}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
});

/* ---------- Tela inicial do cliente ---------- */

export default function TelaComercios({
  onProfilePress,
  onHelpPress,
  onTabChange,
}: Props) {
  const [todosComercios, setTodosComercios] = useState<comercio[]>([]);
  const [avaliacoesPorComercio, setAvaliacoesPorComercio] =
    useState<Record<string, number>>({});
  const [todasCategorias, setTodasCategorias] = useState<categoria[]>([]);

  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState(false);

  const [filtroVisivel, setFiltroVisivel] = useState(false);
  const [textoBusca, setTextoBusca] = useState('');
  const [precoMaximoFiltro, setPrecoMaximoFiltro] =
    useState<number | null>(null);
  const [categoriasFiltro, setCategoriasFiltro] =
    useState<string[] | null>(null);

  const carregar = useCallback(async () => {
    try {
      setErro(false);

      const [
        listaComercios,
        categorias,
        contagemAvaliacoes,
      ] = await Promise.all([
        getComercios(),
        getCategorias(),
        getQuantidadeAvaliacoesPorComercio(),
      ]);

      setTodosComercios(listaComercios);
      setTodasCategorias(categorias);

      const contagens: Record<string, number> = {};

      Object.entries(contagemAvaliacoes).forEach(([id, quantidade]) => {
        contagens[String(id)] = quantidade;
      });

      setAvaliacoesPorComercio(contagens);
    } catch (error) {
      console.error('Erro ao carregar a tela inicial:', error);
      setErro(true);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const nomesCategorias = useMemo(
    () =>
      todasCategorias
        .filter((item) => item.categoriaPaiId === null)
        .map((item) => item.nome),
    [todasCategorias]
  );

  const comerciosExibidos = useMemo(() => {
    let lista = [...todosComercios];

    // 1. Aplicação dos Filtros (Busca, Preço e Categoria)
    const busca = textoBusca.trim().toLowerCase();

    if (busca) {
      lista = lista.filter((item) =>
        item.name.toLowerCase().includes(busca)
      );
    }

    if (precoMaximoFiltro !== null) {
      lista = lista.filter(
        (item) => (item.averageSpend ?? 0) <= precoMaximoFiltro
      );
    }

    if (categoriasFiltro && categoriasFiltro.length > 0) {
      lista = lista.filter(
        (item) =>
          !!item.category && categoriasFiltro.includes(item.category)
      );
    }

    // 2. Cálculo da Ordenação Bayesiana
    // Média de nota padrão da plataforma (ex: 3.5)
    const C = 3.5;
    // Peso de peso/confiança (número de avaliações virtuais necessárias)
    const m = 3;

    lista.sort((a, b) => {
      const vA = avaliacoesPorComercio[String(a.id)] ?? 0;
      const rA = a.rating || 0;
      const pontuacaoA = (vA * rA + m * C) / (vA + m);

      const vB = avaliacoesPorComercio[String(b.id)] ?? 0;
      const rB = b.rating || 0;
      const pontuacaoB = (vB * rB + m * C) / (vB + m);

      // Ordena da maior pontuação para a menor
      return pontuacaoB - pontuacaoA;
    });

    return lista;
  }, [
    todosComercios,
    textoBusca,
    precoMaximoFiltro,
    categoriasFiltro,
    avaliacoesPorComercio,
  ]);

  const aplicarFiltro = useCallback(
    ({
      categorias,
      precoMaximo,
    }: {
      categorias: string[] | null;
      precoMaximo: number | null;
    }) => {
      setCategoriasFiltro(categorias);
      setPrecoMaximoFiltro(precoMaximo);
      setFiltroVisivel(false);
    },
    []
  );

  const limparFiltros = useCallback(() => {
    setTextoBusca('');
    setCategoriasFiltro(null);
    setPrecoMaximoFiltro(null);
  }, []);

  const renderizarComercio = useCallback(
    ({ item }: { item: comercio }) => (
      <ComercioCard
        item={item}
        quantidadeAvaliacoes={
          avaliacoesPorComercio[String(item.id)] ?? 0
        }
      />
    ),
    [avaliacoesPorComercio]
  );

  const temFiltros =
    textoBusca.trim() !== '' ||
    precoMaximoFiltro !== null ||
    Boolean(categoriasFiltro?.length);

  const totalAvaliacoes = useMemo(
    () =>
      Object.values(avaliacoesPorComercio).reduce(
        (total, quantidade) => total + quantidade,
        0
      ),
    [avaliacoesPorComercio]
  );

  return (
    <SafeAreaView style={estilosHome.tela}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Cores.Principal}
      />

      <Header
        onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        placeholder="Pesquisar comércios..."
        onSearch={setTextoBusca}
      />

      {carregando ? (
        <View style={estilosHome.centro}>
          <ActivityIndicator
            size="large"
            color={Cores.Principal}
          />
          <Text style={estilosHome.textoCarregando}>
            Encontrando comércios...
          </Text>
        </View>
      ) : (
        <FlatList
          data={comerciosExibidos}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarComercio}
          style={estilosHome.lista}
          contentContainerStyle={estilosHome.conteudoLista}
          initialNumToRender={6}
          maxToRenderPerBatch={6}
          windowSize={5}
          removeClippedSubviews
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => {
                setAtualizando(true);
                carregar();
              }}
              tintColor={Cores.Principal}
              colors={[Cores.Principal]}
            />
          }
          ListHeaderComponent={
            <View style={estilosHome.cabecalhoLista}>
              <Text style={estilosHome.tituloSecao}>
                Descubra o Cabral
              </Text>

              <Text style={estilosHome.subtitulo}>
                Encontre comércios e serviços perto de você.
              </Text>

              <View style={estilosHome.resumo}>
                <View style={estilosHome.resumoItem}>
                  <View style={estilosHome.resumoIcone}>
                    <Feather
                      name="shopping-bag"
                      size={17}
                      color={Cores.Principal}
                    />
                  </View>

                  <View style={estilosHome.resumoTexto}>
                    <Text style={estilosHome.resumoNumero}>
                      {todosComercios.length}
                    </Text>
                    <Text style={estilosHome.resumoLegenda}>
                      comércios
                    </Text>
                  </View>
                </View>

                <View style={estilosHome.divisorResumo} />

                <View style={estilosHome.resumoItem}>
                  <View style={estilosHome.resumoIcone}>
                    <Feather
                      name="star"
                      size={17}
                      color="#D69A32"
                    />
                  </View>

                  <View style={estilosHome.resumoTexto}>
                    <Text style={estilosHome.resumoNumero}>
                      {totalAvaliacoes}
                    </Text>
                    <Text style={estilosHome.resumoLegenda}>
                      avaliações
                    </Text>
                  </View>
                </View>
              </View>

              <View style={estilosHome.tituloListaLinha}>
                <Text style={estilosHome.tituloLista}>
                  Comércios disponíveis
                </Text>

                <Text style={estilosHome.contagemLista}>
                  {comerciosExibidos.length}
                </Text>
              </View>

              {temFiltros && (
                <Pressable
                  style={estilosHome.limparFiltros}
                  onPress={limparFiltros}
                >
                  <Feather
                    name="x-circle"
                    size={15}
                    color={Cores.Principal}
                  />
                  <Text style={estilosHome.limparFiltrosTexto}>
                    Limpar pesquisa e filtros
                  </Text>
                </Pressable>
              )}
            </View>
          }
          ListEmptyComponent={
            <View style={estilosHome.vazio}>
              <View style={estilosHome.vazioIcone}>
                <Feather
                  name={erro ? 'alert-circle' : 'search'}
                  size={28}
                  color={Cores.Principal}
                />
              </View>

              <Text style={estilosHome.vazioTitulo}>
                {erro
                  ? 'Não foi possível carregar'
                  : temFiltros
                    ? 'Nenhum comércio encontrado'
                    : 'Nenhum comércio cadastrado'}
              </Text>

              <Text style={estilosHome.vazioTexto}>
                {erro
                  ? 'Verifique sua conexão e puxe a lista para baixo para tentar novamente.'
                  : temFiltros
                    ? 'Experimente mudar a pesquisa ou ajustar os filtros.'
                    : 'Os comércios cadastrados aparecerão aqui.'}
              </Text>

              {temFiltros && !erro && (
                <Pressable
                  style={estilosHome.botaoLimpar}
                  onPress={limparFiltros}
                >
                  <Text style={estilosHome.botaoLimparTexto}>
                    Limpar filtros
                  </Text>
                </Pressable>
              )}
            </View>
          }
        />
      )}

      <Footer
        onTabChange={onTabChange}
        activeTab="home"
        tipoUser="cliente"
      />

      <FiltroModal
        visible={filtroVisivel}
        onClose={() => setFiltroVisivel(false)}
        categoriasDisponiveis={nomesCategorias}
        onAplicar={aplicarFiltro}
      />
    </SafeAreaView>
  );
}