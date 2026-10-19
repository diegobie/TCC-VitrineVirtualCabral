
// src/app/anuncios.tsx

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
import { useFocusEffect } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { Props, formatCurrencyBRL } from '../../globais/props';
import { estilosAnunciosCliente } from '@/src/globais/styles';

import { getAnuncios, anuncio } from '../../bancoDeDados/anuncios';
import { getComercios, comercio } from '../../bancoDeDados/lojas';

import Header from '../componentes/header';
import Footer from '../componentes/footer';
import FiltroModal from '../componentes/FIltroModal';
import AnuncioModal from '../componentes/AnuncioModal';

/* ---------- Validade ---------- */

type StatusAnuncio = 'ativo' | 'vencendo' | 'expirado';

function dataLocal(iso: string): Date {
  const [ano, mes, dia] = iso.slice(0, 10).split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

function getStatusAnuncio(dataFim: string): StatusAnuncio {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const fim = dataLocal(dataFim);
  fim.setHours(0, 0, 0, 0);

  const diasRestantes = Math.round(
    (fim.getTime() - hoje.getTime()) / 86400000
  );

  if (diasRestantes < 0) return 'expirado';
  if (diasRestantes <= 2) return 'vencendo';

  return 'ativo';
}

function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

function ordenarAnuncios(lista: anuncio[]): anuncio[] {
  return lista
    .filter((item) => getStatusAnuncio(item.dataFim) !== 'expirado')
    .sort((a, b) => {
      const statusA = getStatusAnuncio(a.dataFim);
      const statusB = getStatusAnuncio(b.dataFim);

      if (statusA === statusB) {
        return (
          dataLocal(a.dataFim).getTime() -
          dataLocal(b.dataFim).getTime()
        );
      }

      if (statusA === 'vencendo') return 1;
      if (statusB === 'vencendo') return -1;

      return 0;
    });
}

/* ---------- Card ---------- */

interface AnunciosCardProps {
  item: anuncio;
  nomeComercio: string;
  onPress: (item: anuncio) => void;
}

const AnunciosCard = memo(function AnunciosCard({
  item,
  nomeComercio,
  onPress,
}: AnunciosCardProps) {
  const status = getStatusAnuncio(item.dataFim);
  const vencendo = status === 'vencendo';

  const textoPrazo =
    vencendo
      ? 'Oferta terminando'
      : `Válido até ${formatarData(item.dataFim)}`;

  return (
    <Pressable
      style={({ pressed }) => [
        estilosAnunciosCliente.card,
        pressed && estilosAnunciosCliente.cardPressionado,
      ]}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imagem }}
        style={estilosAnunciosCliente.imagemCard}
        resizeMode="cover"
      />

      <View style={estilosAnunciosCliente.corpoCard}>
        <Text style={estilosAnunciosCliente.tituloCard} numberOfLines={2}>
          {item.titulo}
        </Text>

        <View style={estilosAnunciosCliente.linhaComercio}>
          <Feather
            name="shopping-bag"
            size={12}
            color={Cores.Principal}
          />
          <Text style={estilosAnunciosCliente.nomeComercio} numberOfLines={1}>
            {nomeComercio}
          </Text>
        </View>

        <View style={estilosAnunciosCliente.linhaPreco}>
          <Text style={estilosAnunciosCliente.precoPromo}>
            {formatCurrencyBRL(item.precoPromo)}
          </Text>

          <Text style={estilosAnunciosCliente.precoAntigo}>
            {formatCurrencyBRL(item.precoAntigo)}
          </Text>
        </View>

        <View
          style={[
            estilosAnunciosCliente.prazoContainer,
            vencendo && estilosAnunciosCliente.prazoContainerUrgente,
          ]}
        >
          <Feather
            name={vencendo ? 'clock' : 'calendar'}
            size={11}
            color={vencendo ? Cores.Destaques : Cores.Principal}
          />

          <Text
            style={[
              estilosAnunciosCliente.prazoTexto,
              vencendo && estilosAnunciosCliente.prazoTextoUrgente,
            ]}
          >
            {textoPrazo}
          </Text>
        </View>
      </View>

      <Feather
        name="chevron-right"
        size={19}
        color="#A0A0A0"
        style={estilosAnunciosCliente.seta}
      />
    </Pressable>
  );
});

/* ---------- Tela ---------- */

export default function TelaAnuncios({
  onProfilePress,
  onHelpPress,
  onTabChange,
}: Props) {
  const [anuncios, setAnuncios] = useState<anuncio[]>([]);
  const [comerciosPorId, setComerciosPorId] = useState<
    Record<string, comercio>
  >({});

  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState(false);

  const [anuncioSelecionado, setAnuncioSelecionado] =
    useState<anuncio | null>(null);

  const [textoBusca, setTextoBusca] = useState('');
  const [precoMaximoFiltro, setPrecoMaximoFiltro] =
    useState<number | null>(null);
  const [categoriasFiltro, setCategoriasFiltro] =
    useState<string[] | null>(null);
  const [filtroVisivel, setFiltroVisivel] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setErro(false);

      const [listaAnuncios, listaComercios] = await Promise.all([
        getAnuncios(),
        getComercios(),
      ]);

      const mapa: Record<string, comercio> = {};

      listaComercios.forEach((item) => {
        mapa[String(item.id)] = item;
      });

      setAnuncios(listaAnuncios);
      setComerciosPorId(mapa);
    } catch (error) {
      console.error('Erro ao buscar anúncios e comércios:', error);
      setErro(true);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  // Atualiza os anúncios ao voltar para a tela.
  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const anunciosOrdenados = useMemo(
    () => ordenarAnuncios(anuncios),
    [anuncios]
  );

  const categoriasDisponiveis = useMemo(() => {
    const categorias = anunciosOrdenados
      .map(
        (item) =>
          comerciosPorId[String(item.comercioId)]?.category
      )
      .filter((categoria): categoria is string => Boolean(categoria));

    return Array.from(new Set(categorias));
  }, [anunciosOrdenados, comerciosPorId]);

  const anunciosFiltrados = useMemo(() => {
    let lista = anunciosOrdenados;

    const busca = textoBusca.trim().toLowerCase();

    if (busca) {
      lista = lista.filter((item) => {
        const titulo = item.titulo.toLowerCase();
        const nomeComercio =
          comerciosPorId[String(item.comercioId)]?.name?.toLowerCase() ?? '';

        return titulo.includes(busca) || nomeComercio.includes(busca);
      });
    }

    if (precoMaximoFiltro !== null) {
      lista = lista.filter(
        (item) => item.precoPromo <= precoMaximoFiltro
      );
    }

    if (categoriasFiltro && categoriasFiltro.length > 0) {
      lista = lista.filter((item) => {
        const categoria =
          comerciosPorId[String(item.comercioId)]?.category;

        return Boolean(
          categoria && categoriasFiltro.includes(categoria)
        );
      });
    }

    return lista;
  }, [
    anunciosOrdenados,
    textoBusca,
    precoMaximoFiltro,
    categoriasFiltro,
    comerciosPorId,
  ]);

  const abrirAnuncio = useCallback((item: anuncio) => {
    setAnuncioSelecionado(item);
  }, []);

  const renderizarAnuncio = useCallback(
    ({ item }: { item: anuncio }) => (
      <AnunciosCard
        item={item}
        nomeComercio={
          comerciosPorId[String(item.comercioId)]?.name ??
          'Comércio'
        }
        onPress={abrirAnuncio}
      />
    ),
    [comerciosPorId, abrirAnuncio]
  );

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

  const temFiltros =
    textoBusca.trim() !== '' ||
    precoMaximoFiltro !== null ||
    Boolean(categoriasFiltro?.length);

  return (
    <SafeAreaView style={estilosAnunciosCliente.tela}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Cores.Principal}
      />

      <Header
        onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        placeholder="Pesquisar anúncios..."
        onSearch={setTextoBusca}
      />

      {carregando ? (
        <View style={estilosAnunciosCliente.centro}>
          <ActivityIndicator
            size="large"
            color={Cores.Principal}
          />
          <Text style={estilosAnunciosCliente.textoCarregando}>
            Carregando ofertas...
          </Text>
        </View>
      ) : (
        <FlatList
          data={anunciosFiltrados}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarAnuncio}
          style={estilosAnunciosCliente.lista}
          contentContainerStyle={estilosAnunciosCliente.conteudoLista}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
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
            <View style={estilosAnunciosCliente.cabecalhoLista}>
              <Text style={estilosAnunciosCliente.tituloSecao}>
                Ofertas para você
              </Text>

              <Text style={estilosAnunciosCliente.subtitulo}>
                Encontre promoções dos comércios da sua região.
              </Text>

              <View style={estilosAnunciosCliente.resumo}>
                <View style={estilosAnunciosCliente.resumoIcone}>
                  <Feather
                    name="tag"
                    size={18}
                    color={Cores.Principal}
                  />
                </View>

                <View style={estilosAnunciosCliente.resumoTexto}>
                  <Text style={estilosAnunciosCliente.resumoTitulo}>
                    {anunciosFiltrados.length}{' '}
                    {anunciosFiltrados.length === 1
                      ? 'oferta encontrada'
                      : 'ofertas encontradas'}
                  </Text>

                  <Text style={estilosAnunciosCliente.resumoSubtitulo}>
                    Confira os preços e a validade.
                  </Text>
                </View>
              </View>

              {temFiltros && (
                <Pressable
                  style={estilosAnunciosCliente.limparFiltros}
                  onPress={limparFiltros}
                >
                  <Feather
                    name="x-circle"
                    size={15}
                    color={Cores.Principal}
                  />
                  <Text style={estilosAnunciosCliente.limparFiltrosTexto}>
                    Limpar pesquisa e filtros
                  </Text>
                </Pressable>
              )}
            </View>
          }
          ListEmptyComponent={
            <View style={estilosAnunciosCliente.vazio}>
              <View style={estilosAnunciosCliente.vazioIcone}>
                <Feather
                  name={erro ? 'alert-circle' : 'search'}
                  size={28}
                  color={Cores.Principal}
                />
              </View>

              <Text style={estilosAnunciosCliente.vazioTitulo}>
                {erro
                  ? 'Não foi possível carregar'
                  : temFiltros
                    ? 'Nenhuma oferta encontrada'
                    : 'Nenhuma oferta disponível'}
              </Text>

              <Text style={estilosAnunciosCliente.vazioTexto}>
                {erro
                  ? 'Verifique sua conexão e puxe a lista para baixo para tentar novamente.'
                  : temFiltros
                    ? 'Tente mudar os termos da pesquisa ou ajustar os filtros.'
                    : 'Quando houver promoções disponíveis, elas aparecerão aqui.'}
              </Text>

              {temFiltros && !erro && (
                <Pressable
                  style={estilosAnunciosCliente.botaoLimpar}
                  onPress={limparFiltros}
                >
                  <Text style={estilosAnunciosCliente.botaoLimparTexto}>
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
        activeTab="anuncios"
        tipoUser="cliente"
      />

      <FiltroModal
        visible={filtroVisivel}
        onClose={() => setFiltroVisivel(false)}
        categoriasDisponiveis={categoriasDisponiveis}
        onAplicar={aplicarFiltro}
      />

      <AnuncioModal
        anuncio={anuncioSelecionado}
        comercio={
          anuncioSelecionado
            ? comerciosPorId[
                String(anuncioSelecionado.comercioId)
              ] ?? null
            : null
        }
        onClose={() => setAnuncioSelecionado(null)}
      />
    </SafeAreaView>
  );
}

/* ---------- Estilos exclusivos desta tela ---------- */

