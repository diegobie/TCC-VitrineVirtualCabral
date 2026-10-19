
// src/app/comerciante/anuncios.tsx

import React, { memo, useCallback, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { Props, formatCurrencyBRL } from '../../globais/props';
import Footer from '../componentes/footer';
import { getAnuncios, anuncio } from '../../bancoDeDados/anuncios';
import { comercio, getComercios } from '../../bancoDeDados/lojas';
import HeaderPadrao from '../componentes/header_padrao';
import AnuncioModal from '../componentes/AnuncioModal';
import { estilosAnunciosComerciante } from '../../globais/styles';

/* ---------- Datas ---------- */

function isoParaData(iso: string): Date {
  const [ano, mes, dia] = iso.slice(0, 10).split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

function hojeZerado(): Date {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return hoje;
}

function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

function anuncioValido(item: anuncio): boolean {
  return isoParaData(item.dataFim).getTime() >= hojeZerado().getTime();
}

type TomPrazo = 'normal' | 'urgente' | 'agendado';

function descreverPrazo(
  item: anuncio
): { texto: string; tom: TomPrazo } {
  const hoje = hojeZerado();

  if (isoParaData(item.dataInicio).getTime() > hoje.getTime()) {
    return {
      texto: `Começa em ${formatarData(item.dataInicio)}`,
      tom: 'agendado',
    };
  }

  const dias = Math.round(
    (isoParaData(item.dataFim).getTime() - hoje.getTime()) / 86400000
  );

  if (dias === 0) {
    return { texto: 'Encerra hoje', tom: 'urgente' };
  }

  if (dias === 1) {
    return { texto: 'Encerra amanhã', tom: 'urgente' };
  }

  return {
    texto: `Válido até ${formatarData(item.dataFim)}`,
    tom: 'normal',
  };
}

/* ---------- Card de anúncio ---------- */

type AnuncioCardProps = {
  item: anuncio;
  nomeComercio: string;
  onPress: (item: anuncio) => void;
};

const AnuncioCard = memo(function AnuncioCard({
  item,
  nomeComercio,
  onPress,
}: AnuncioCardProps) {
  const prazo = descreverPrazo(item);

  return (
    <Pressable
      style={({ pressed }) => [
        estilosAnunciosComerciante.card,
        pressed && estilosAnunciosComerciante.cardPressionado,
      ]}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imagem }}
        style={estilosAnunciosComerciante.cardImagem}
        resizeMode="cover"
      />

      <View style={estilosAnunciosComerciante.cardCorpo}>
        <Text style={estilosAnunciosComerciante.cardTitulo} numberOfLines={2}>
          {item.titulo}
        </Text>

        <View style={estilosAnunciosComerciante.comercioLinha}>
          <Feather name="map-pin" size={12} color={Cores.Principal} />
          <Text style={estilosAnunciosComerciante.cardComercio} numberOfLines={1}>
            {nomeComercio}
          </Text>
        </View>

        <View style={estilosAnunciosComerciante.precoLinha}>
          <Text style={estilosAnunciosComerciante.precoPromo}>
            {formatCurrencyBRL(item.precoPromo)}
          </Text>

          <Text style={estilosAnunciosComerciante.precoAntigo}>
            {formatCurrencyBRL(item.precoAntigo)}
          </Text>
        </View>

        <View
          style={[
            estilosAnunciosComerciante.prazoContainer,
            prazo.tom === 'urgente' && estilosAnunciosComerciante.prazoContainerUrgente,
            prazo.tom === 'agendado' && estilosAnunciosComerciante.prazoContainerAgendado,
          ]}
        >
          <Feather
            name={prazo.tom === 'urgente' ? 'clock' : prazo.tom === 'agendado' ? 'calendar' : 'check-circle'}
            size={12}
            color={
              prazo.tom === 'urgente'
                ? Cores.Destaques
                : Cores.Principal
            }
          />
          <Text
            style={[
              estilosAnunciosComerciante.prazo,
              prazo.tom === 'urgente' && estilosAnunciosComerciante.prazoUrgente,
              prazo.tom === 'agendado' && estilosAnunciosComerciante.prazoAgendado,
            ]}
          >
            {prazo.texto}
          </Text>
        </View>
      </View>

      <Feather
        name="chevron-right"
        size={18}
        color="#A0A0A0"
        style={estilosAnunciosComerciante.seta}
      />
    </Pressable>
  );
});

/* ---------- Tela de anúncios ---------- */

export default function ComercianteAnunciosScreen({
  onHelpPress,
  onTabChange,
}: Props) {
  const [anuncios, setAnuncios] = useState<anuncio[]>([]);
  const [comerciosPorId, setComerciosPorId] = useState<
    Record<string, comercio>
  >({});
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [anuncioSelecionado, setAnuncioSelecionado] =
    useState<anuncio | null>(null);

  const carregar = useCallback(async () => {
    try {
      setErro(null);

      const [listaAnuncios, listaComercios] = await Promise.all([
        getAnuncios(),
        getComercios(),
      ]);

      // Mantém apenas anúncios que ainda não passaram da data final.
      const validos = listaAnuncios
        .filter(anuncioValido)
        .sort(
          (a, b) =>
            isoParaData(a.dataFim).getTime() -
            isoParaData(b.dataFim).getTime()
        );

      const mapa: Record<string, comercio> = {};

      listaComercios.forEach((item) => {
        mapa[String(item.id)] = item;
      });

      setAnuncios(validos);
      setComerciosPorId(mapa);
    } catch (error) {
      console.error('Erro ao buscar anúncios:', error);
      setErro('Não foi possível carregar os anúncios.');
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

  const atualizarLista = useCallback(() => {
    setAtualizando(true);
    carregar();
  }, [carregar]);

  const abrirNovoAnuncio = useCallback(() => {
    router.push('/comerciante/novo-anuncio');
  }, []);

  const abrirAnuncio = useCallback((item: anuncio) => {
    setAnuncioSelecionado(item);
  }, []);

  const renderizarAnuncio = useCallback(
    ({ item }: { item: anuncio }) => (
      <AnuncioCard
        item={item}
        nomeComercio={
          comerciosPorId[String(item.comercioId)]?.name ?? 'Comércio'
        }
        onPress={abrirAnuncio}
      />
    ),
    [comerciosPorId, abrirAnuncio]
  );

  return (
    <SafeAreaView style={estilosAnunciosComerciante.tela}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Cores.Principal}
      />

      <HeaderPadrao
        titulo="Meus anúncios"
        onHelpPress={onHelpPress}
      />

      {carregando ? (
        <View style={estilosAnunciosComerciante.centro}>
          <ActivityIndicator size="large" color={Cores.Principal} />
          <Text style={estilosAnunciosComerciante.textoCarregando}>
            Carregando anúncios...
          </Text>
        </View>
      ) : (
        <FlatList
          style={estilosAnunciosComerciante.lista}
          contentContainerStyle={estilosAnunciosComerciante.listaConteudo}
          data={anuncios}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderizarAnuncio}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          removeClippedSubviews
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={atualizarLista}
              tintColor={Cores.Principal}
              colors={[Cores.Principal]}
            />
          }
          ListHeaderComponent={
            <View style={estilosAnunciosComerciante.cabecalhoLista}>
              <View style={estilosAnunciosComerciante.introducao}>
                <Text style={estilosAnunciosComerciante.tituloSecao}>
                  Ofertas do seu comércio
                </Text>
                <Text style={estilosAnunciosComerciante.subtitulo}>
                  Gerencie suas promoções em um só lugar.
                </Text>
              </View>

              <Pressable
                style={({ pressed }) => [
                  estilosAnunciosComerciante.botaoNovo,
                  pressed && estilosAnunciosComerciante.botaoPressionado,
                ]}
                onPress={abrirNovoAnuncio}
              >
                <Feather
                  name="plus-circle"
                  size={19}
                  color={Cores.branco}
                />
                <Text style={estilosAnunciosComerciante.botaoNovoTexto}>
                  Novo anúncio
                </Text>
              </Pressable>

              <View style={estilosAnunciosComerciante.contagem}>
                <Text style={estilosAnunciosComerciante.contagemTexto}>
                  Anúncios ativos
                </Text>
                <View style={estilosAnunciosComerciante.contagemNumero}>
                  <Text style={estilosAnunciosComerciante.contagemNumeroTexto}>
                    {anuncios.length}
                  </Text>
                </View>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={estilosAnunciosComerciante.vazio}>
              <View style={estilosAnunciosComerciante.iconeVazio}>
                <Feather
                  name={erro ? 'alert-circle' : 'tag'}
                  size={28}
                  color={Cores.Principal}
                />
              </View>

              <Text style={estilosAnunciosComerciante.vazioTitulo}>
                {erro ? 'Algo deu errado' : 'Nenhum anúncio ativo'}
              </Text>

              <Text style={estilosAnunciosComerciante.vazioTexto}>
                {erro
                  ? `${erro} Puxe a lista para baixo para tentar novamente.`
                  : 'Suas promoções aparecerão aqui. Que tal publicar a primeira?'}
              </Text>

              {erro && (
                <Pressable
                  style={estilosAnunciosComerciante.botaoTentar}
                  onPress={atualizarLista}
                >
                  <Text style={estilosAnunciosComerciante.botaoTentarTexto}>
                    Tentar novamente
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
        tipoUser="comerciante"
      />

      <AnuncioModal
        anuncio={anuncioSelecionado}
        comercio={
          anuncioSelecionado
            ? comerciosPorId[String(anuncioSelecionado.comercioId)] ?? null
            : null
        }
        onClose={() => setAnuncioSelecionado(null)}
      />
    </SafeAreaView>
  );
}




