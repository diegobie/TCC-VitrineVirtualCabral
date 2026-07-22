import React, { useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Image,
} from 'react-native';
import { router } from 'expo-router';

import { styles } from './styles_anuncios';
import { Cores } from '../../globais/cores';
import { Props } from '../../globais/props';
import { ANUNCIOS, anuncio } from '../../../bancoDeDados/anuncios';
import { COMERCIOS, comercio } from '../../../bancoDeDados/lojas';
import Header from "../../componentes/header";
import Footer from '../../componentes/footer';
import FiltroModal from '../../componentes/FIltroModal';
import AnuncioModal from '../../componentes/AnuncioModal';

//const [anuncioSelecionado, setAnuncioSelecionado] = useState<anuncio | null>(null);
const comerciosPorId: Record<string, comercio> = {};
COMERCIOS.forEach((c) => {
  comerciosPorId[c.id] = c;
});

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

function AnunciosCard({ item, onPress }: { item: anuncio; onPress: (item: anuncio) => void }) {
  const status = getStatusAnuncio(item.dataFim);
  const vencendo = status === 'vencendo';

  return (
    <TouchableOpacity
      style={[styles.card, vencendo && styles.cardVencido]}
      activeOpacity={0.85}
      disabled={vencendo}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imagem }}
        style={styles.cardImage}
        resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.titulo}</Text>
        <View style={styles.precoRow}>
          <Text style={{ color: vencendo ? '#8A8A8A' : Cores.rosaDestaques, fontWeight: 'bold' }}>
            R$ {item.precoPromo.toFixed(2)}
          </Text>
          <Text style={styles.precoAntigo}>
            {item.precoAntigo.toFixed(2)}
          </Text>
        </View>
        <Text style={styles.cardComercio}>
          {comerciosPorId[item.comercioId]?.name ?? 'Comércio não encontrado'}
        </Text>
        {vencendo && <Text style={styles.tagVencido}>Oferta encerrada</Text>}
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
  const [anuncioSelecionado, setAnuncioSelecionado] = useState<anuncio | null>(null);
  const anunciosOrdenados = useMemo(() => ordenarAnuncios(ANUNCIOS), []);
  const [comerciosExibidos, setComerciosExibidos] = useState<anuncio[]>(anunciosOrdenados);
  const [filtroVisivel, setFiltroVisivel] = useState(false);
  const handleSearchOnPage = (textoDigitado: string) => {
    if (textoDigitado.trim() === '') {
      setComerciosExibidos(anunciosOrdenados);
    } else {
      const listaFiltrada = anunciosOrdenados.filter((anuncio) =>
        anuncio.titulo.toLowerCase().includes(textoDigitado.toLowerCase())
      );
      setComerciosExibidos(listaFiltrada);
    }
  };

  const handleAplicarFiltro = ({ categorias, precoMaximo }: { categorias: string[]; precoMaximo: number }) => {
    console.log('Filtro aplicado:', categorias, precoMaximo);
    setFiltroVisivel(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.laranjaPrincipal} />

      <Header onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        onSearch={handleSearchOnPage} />

      <FlatList
        data={comerciosExibidos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AnunciosCard item={item} onPress={setAnuncioSelecionado} />}
        contentContainerStyle={styles.listContent}
        style={styles.list}
        ListEmptyComponent={() => (
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ color: 'gray', textAlign: 'center' }}>
              Nenhum comércio encontrado com esse nome.
            </Text>
          </View>
        )}
      />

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