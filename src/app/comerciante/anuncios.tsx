// src/app/comerciante/anuncios.tsx
import React, { useCallback, useState } from 'react';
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

import { Cores } from "../../globais/cores";
import { styles } from "../../globais/styles";
import { Props, formatCurrencyBRL } from '../../globais/props';
import Footer from '../componentes/footer';
import { getAnuncios, anuncio } from '../../bancoDeDados/anuncios';
import { comercio, getComercios } from '../../bancoDeDados/lojas';
import HeaderPadrao from '../componentes/header_padrao';
import AnuncioModal from '../componentes/AnuncioModal';

/* ---------- datas ---------- */

// "2026-07-25" -> Date local. new Date("2026-07-25") interpreta como UTC e, no
// Brasil (UTC-3), vira 24/07 às 21h: o último dia de validade contaria como vencido.
function isoParaData(iso: string): Date {
  const [ano, mes, dia] = iso.slice(0, 10).split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

function hojeZerado(): Date {
  const h = new Date();
  h.setHours(0, 0, 0, 0);
  return h;
}

function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

// Válido = ainda não passou do último dia (inclui os que começam no futuro)
function anuncioValido(a: anuncio): boolean {
  return isoParaData(a.dataFim).getTime() >= hojeZerado().getTime();
}

type Tom = 'normal' | 'urgente' | 'agendado';

function descreverPrazo(a: anuncio): { texto: string; tom: Tom } {
  const hoje = hojeZerado();

  if (isoParaData(a.dataInicio).getTime() > hoje.getTime()) {
    return { texto: `Começa em ${formatarData(a.dataInicio)}`, tom: 'agendado' };
  }

  const dias = Math.round(
    (isoParaData(a.dataFim).getTime() - hoje.getTime()) / 86400000
  );

  if (dias === 0) return { texto: 'Encerra hoje', tom: 'urgente' };
  if (dias === 1) return { texto: 'Encerra amanhã', tom: 'urgente' };
  return { texto: `Válido até ${formatarData(a.dataFim)}`, tom: 'normal' };
}

/* ---------- card ---------- */

function AnuncioCard({
  item,
  nomeComercio,
  onPress,
}: {
  item: anuncio;
  nomeComercio: string;
  onPress: (item: anuncio) => void;
}) {
  const prazo = descreverPrazo(item);

  return (
    <Pressable
      style={({ pressed }) => [estilos.card, pressed && { opacity: 0.85 }]}
      onPress={() => onPress(item)}
    >
      <Image source={{ uri: item.imagem }} style={estilos.cardImagem} resizeMode="cover" />

      <View style={estilos.cardCorpo}>
        <Text style={estilos.cardTitulo} numberOfLines={2}>
          {item.titulo}
        </Text>
        <Text style={estilos.cardComercio} numberOfLines={1}>
          {nomeComercio}
        </Text>

        <View style={estilos.precoLinha}>
          <Text style={estilos.precoPromo}>{formatCurrencyBRL(item.precoPromo)}</Text>
          <Text style={estilos.precoAntigo}>{formatCurrencyBRL(item.precoAntigo)}</Text>
        </View>

        <Text
          style={[
            estilos.prazo,
            prazo.tom === 'urgente' && estilos.prazoUrgente,
            prazo.tom === 'agendado' && estilos.prazoAgendado,
          ]}
        >
          {prazo.texto}
        </Text>
      </View>
    </Pressable>
  );
}

/* ---------- tela ---------- */

export default function ComercianteAnunciosScreen({ onHelpPress, onTabChange }: Props) {
  const [anuncios, setAnuncios] = useState<anuncio[]>([]);
  const [comerciosPorId, setComerciosPorId] = useState<Record<string, comercio>>({});
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [anuncioSelecionado, setAnuncioSelecionado] = useState<anuncio | null>(null);

  const carregar = useCallback(async () => {
    try {
      setErro(null);
      const [listaAnuncios, listaComercios] = await Promise.all([
        getAnuncios(),
        getComercios(),
      ]);

      // Sem login ainda: mostra TODOS os anúncios válidos, os que encerram antes primeiro.
      // Quando o login funcionar, filtre aqui por comercioId dos comércios do usuário.
      const validos = listaAnuncios
        .filter(anuncioValido)
        .sort((a, b) => isoParaData(a.dataFim).getTime() - isoParaData(b.dataFim).getTime());

      const mapa: Record<string, comercio> = {};
      listaComercios.forEach((c) => {
        mapa[String(c.id)] = c;
      });

      setAnuncios(validos);
      setComerciosPorId(mapa);
    } catch (err) {
      console.error('Erro ao buscar anúncios:', err);
      setErro('Não foi possível carregar os anúncios. Puxe a lista para baixo para tentar de novo.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  // Recarrega sempre que a tela volta ao foco (ex.: depois de publicar um anúncio novo)
  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  return (
    <SafeAreaView style={styles.safeAreaComerciante}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

      <HeaderPadrao titulo="Anúncios" onHelpPress={onHelpPress} />

      {carregando ? (
        <View style={estilos.centro}>
          <ActivityIndicator size="large" color={Cores.Principal} />
        </View>
      ) : (
        <FlatList
          style={estilos.lista}
          contentContainerStyle={estilos.listaConteudo}
          data={anuncios}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <AnuncioCard
              item={item}
              nomeComercio={comerciosPorId[String(item.comercioId)]?.name ?? 'Comércio'}
              onPress={setAnuncioSelecionado}
            />
          )}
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
            <Pressable
              style={estilos.botaoNovo}
              onPress={() => router.push('/comerciante/novo-anuncio')}
            >
              <Feather name="plus" size={18} color={Cores.branco} />
              <Text style={estilos.botaoNovoTexto}>Novo anúncio</Text>
            </Pressable>
          }
          ListEmptyComponent={
            <View style={estilos.vazio}>
              <Text style={estilos.vazioTexto}>
                {erro ?? 'Nenhum anúncio ativo no momento. Toque em "Novo anúncio" para publicar o primeiro.'}
              </Text>
            </View>
          }
        />
      )}

      <Footer onTabChange={onTabChange} activeTab="anuncios" tipoUser="comerciante" />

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

const estilos = StyleSheet.create({
  centro: {
    flex: 1,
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
  botaoNovo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Cores.Destaques,
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 4,
  },
  botaoNovoTexto: {
    color: Cores.branco,
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 10,
    backgroundColor: Cores.branco,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  cardImagem: {
    width: 88,
    height: 88,
    borderRadius: 10,
    backgroundColor: '#F0F0F0',
  },
  cardCorpo: {
    flex: 1,
    justifyContent: 'center',
  },
  cardTitulo: {
    fontSize: 14,
    fontWeight: '700',
    color: '#241713',
  },
  cardComercio: {
    fontSize: 12,
    color: '#8A8A8A',
    marginTop: 2,
  },
  precoLinha: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 6,
  },
  precoPromo: {
    fontSize: 15,
    fontWeight: '700',
    color: Cores.Destaques,
  },
  precoAntigo: {
    fontSize: 12,
    color: '#8A8A8A',
    textDecorationLine: 'line-through',
  },
  prazo: {
    fontSize: 11,
    color: '#8A8A8A',
    marginTop: 4,
  },
  prazoUrgente: {
    color: Cores.Destaques,
    fontWeight: '600',
  },
  prazoAgendado: {
    color: '#555',
    fontWeight: '600',
  },
  vazio: {
    padding: 24,
    alignItems: 'center',
  },
  vazioTexto: {
    color: 'gray',
    textAlign: 'center',
    lineHeight: 20,
  },
});