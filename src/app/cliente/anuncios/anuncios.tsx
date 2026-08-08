import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
import { router, Stack } from 'expo-router';

import { styles } from '../../styles';
import { Cores } from '../../globais/cores';
import { Props } from '../../globais/props';
import { getAnuncios, anuncio } from '../../../bancoDeDados/anuncios';
import { getComercios, comercio } from '../../../bancoDeDados/lojas';
import Header from "../../componentes/header";
import Footer from '../../componentes/footer';
import FiltroModal from '../../componentes/FIltroModal';
import AnuncioModal from '../../componentes/AnuncioModal';

function getStatusAnuncio(dataFim: string): 'ativo' | 'vencendo' | 'expirado' {
  const hoje = new Date();
  const fim = new Date(dataFim);

  hoje.setHours(0, 0, 0, 0);
  fim.setHours(0, 0, 0, 0);

  const diffDias = Math.floor((hoje.getTime() - fim.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDias <= 0) return 'ativo';
  if (diffDias <= 2) return 'vencendo';
  return 'expirado';
}

function ordenarAnuncios(lista: anuncio[]) {
  return lista
    .filter((item) => getStatusAnuncio(item.dataFim) !== 'expirado')
    .sort((a, b) => {
      const statusA = getStatusAnuncio(a.dataFim);
      const statusB = getStatusAnuncio(b.dataFim);
      if (statusA === statusB) return 0;
      if (statusA === 'vencendo') return 1;
      if (statusB === 'vencendo') return -1;
      return 0;
    });
}

function AnunciosCard({
  item,
  comerciosPorId,
  onPress,
}: {
  item: anuncio;
  comerciosPorId: Record<string, comercio>;
  onPress: (item: anuncio) => void;
}) {
  const status = getStatusAnuncio(item.dataFim);
  const vencendo = status === 'vencendo';

  return (
    <TouchableOpacity
      style={[styles.cardAnuncios, vencendo && styles.cardVencidoAnuncios]}
      activeOpacity={0.85}
      disabled={vencendo}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imagem }}
        style={styles.cardImageAnuncios}
        resizeMode="cover" />
      <View style={styles.cardBodyAnuncios}>
        <Text style={styles.cardNameAnuncios}>{item.titulo}</Text>
        <View style={styles.precoRowAnuncios}>
          <Text style={{ color: vencendo ? '#8A8A8A' : Cores.rosaDestaques, fontWeight: 'bold' }}>
            R$ {item.precoPromo.toFixed(2)}
          </Text>
          <Text style={styles.precoAntigoAnuncios}>
            {item.precoAntigo.toFixed(2)}
          </Text>
        </View>
        <Text style={styles.cardComercioAnuncios}>
          {comerciosPorId[item.comercioId]?.name ?? 'Comércio não encontrado'}
        </Text>
        {vencendo && <Text style={styles.tagVencidoAnuncios}>Oferta encerrada</Text>}
      </View>
    </TouchableOpacity>
  );
}

export default function TelaAnuncios({
  onProfilePress,
  onHelpPress,
  onTabChange,
  activeTab,
}: Props) {
  const [anuncios, setAnuncios] = useState<anuncio[]>([]);
  const [comerciosPorId, setComerciosPorId] = useState<Record<string, comercio>>({});
  const [carregando, setCarregando] = useState(true);
  const [anuncioSelecionado, setAnuncioSelecionado] = useState<anuncio | null>(null);
  const [textoBusca, setTextoBusca] = useState('');
  const [precoMaximoFiltro, setPrecoMaximoFiltro] = useState<number | null>(null);
  const [filtroVisivel, setFiltroVisivel] = useState(false);

  const anunciosOrdenados = useMemo(() => ordenarAnuncios(anuncios), [anuncios]);

  const comerciosExibidos = useMemo(() => {
    let lista = anunciosOrdenados;

    if (textoBusca.trim() !== '') {
      lista = lista.filter((item) =>
        item.titulo.toLowerCase().includes(textoBusca.toLowerCase())
      );
    }

    if (precoMaximoFiltro !== null) {
      lista = lista.filter((item) => item.precoPromo <= precoMaximoFiltro);
    }

    return lista;
  }, [anunciosOrdenados, textoBusca, precoMaximoFiltro]);
  useEffect(() => {
    let ativo = true;

    Promise.all([getAnuncios(), getComercios()])
      .then(([listaAnuncios, listaComercios]) => {
        if (!ativo) return;
        setAnuncios(listaAnuncios);

        const mapa: Record<string, comercio> = {};
        listaComercios.forEach((c) => {
          mapa[c.id] = c;
        });
        setComerciosPorId(mapa);
      })
      .catch((err) => {
        console.error('Erro ao buscar anúncios/comércios:', err);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  const handleSearchOnPage = (textoDigitado: string) => {
    setTextoBusca(textoDigitado);
  };

  const handleAplicarFiltro = ({ categorias, precoMaximo }: { categorias: string[]; precoMaximo: number }) => {
    console.log('recebido no TelaAnuncios:', precoMaximo); //
    setPrecoMaximoFiltro(precoMaximo);
    setFiltroVisivel(false);
  };

  return (
    <SafeAreaView style={styles.safeAreaAnuncios}>
      <Stack.Screen options={{ animation: 'slide_from_right' }} />
      <StatusBar barStyle="light-content" backgroundColor={Cores.laranjaPrincipal} />

      <Header onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        onSearch={handleSearchOnPage} />

      {carregando ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={Cores.laranjaPrincipal} />
        </View>
      ) : (
        <FlatList
          data={comerciosExibidos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AnunciosCard item={item} comerciosPorId={comerciosPorId} onPress={setAnuncioSelecionado} />
          )}
          contentContainerStyle={styles.listContentAnuncios}
          style={styles.listAnuncios}
          ListEmptyComponent={() => (
            <View style={{ padding: 20, alignItems: 'center' }}>
              <Text style={{ color: 'gray', textAlign: 'center' }}>
                Nenhum comércio encontrado com esse nome.
              </Text>
            </View>
          )}
        />
      )}

      <Footer onTabChange={onTabChange}
        activeTab="anuncios" />

      <FiltroModal {...({
        visible: filtroVisivel,
        onClose: () => setFiltroVisivel(false),
        onAplicar: handleAplicarFiltro,
      } as any)} />

      <AnuncioModal
        anuncio={anuncioSelecionado}
        comercio={anuncioSelecionado ? comerciosPorId[anuncioSelecionado.comercioId] ?? null : null}
        onClose={() => setAnuncioSelecionado(null)}
      />
    </SafeAreaView>
  );
}
