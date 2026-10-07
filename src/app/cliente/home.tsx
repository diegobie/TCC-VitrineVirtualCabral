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

import { styles } from '../../globais/styles';
import { Cores } from '../../globais/cores';
import { Props } from '../../globais/props';
import { getComercios, getCategorias, categoria, comercio } from '../../bancoDeDados/lojas';
import { getQuantidadeAvaliacoesPorComercio } from '../../bancoDeDados/avaliacoes';
import Header from "../componentes/header";
import Footer from '../componentes/footer';
import FiltroModal from '../componentes/FIltroModal';


function Stars({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <View style={styles.starsRowHome}>
      {Array.from({ length: max }).map((_, i) => (
        <Text
          key={i}
          style={[styles.starHome, i < rating ? styles.starFilledHome : styles.starEmptyHome]}
        >
          ★
        </Text>
      ))}
    </View>
  );
}

function ComercioCard({ item, quantidadeAvaliacoes }: { item: comercio; quantidadeAvaliacoes: number }) {
  return (
    <TouchableOpacity
      style={styles.cardHome}
      activeOpacity={0.85}
      onPress={() => router.push({
        pathname: '/cliente/detalhes',
        params: { id: item.id }
      })}
    >
      <Image source={item.image} style={styles.cardImageHome} resizeMode="cover" />
      <View style={styles.cardBodyHome}>
        <Text style={styles.cardNameHome}>{item.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Stars rating={item.rating} />
          <Text style={{ fontSize: 12, color: '#8A8A8A' }}>({quantidadeAvaliacoes})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function TelaComercios({
  onProfilePress,
  onHelpPress,
  onTabChange,
  activeTab,
}: Props) {

  const [todosComercios, setTodosComercios] = useState<comercio[]>([]);
  const [avaliacoesPorComercio, setAvaliacoesPorComercio] = useState<Record<number, number>>({});
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [filtroVisivel, setFiltroVisivel] = useState(false);
  const [textoBusca, setTextoBusca] = useState('');
  const [precoMaximoFiltro, setPrecoMaximoFiltro] = useState<number | null>(null);
  const [categoriasFiltro, setCategoriasFiltro] = useState<string[] | null>(null);
  const [todasCategorias, setTodasCategorias] = useState<categoria[]>([]);

  const nomesCategorias = useMemo(
    () => todasCategorias.filter((c) => c.categoriaPaiId === null).map((c) => c.nome),
    [todasCategorias]
  );

  useEffect(() => {
    let ativo = true;

    Promise.all([
      getComercios(),
      getCategorias(),
      getQuantidadeAvaliacoesPorComercio(),
    ])
      .then(([listaComercios, categorias, contagemAvaliacoes]) => {
        if (!ativo) return;
        setTodosComercios(listaComercios);
        setTodasCategorias(categorias); // ← corrigido: popula o estado que o useMemo realmente lê
        setAvaliacoesPorComercio(contagemAvaliacoes);
      })
      .catch((err) => {
        console.error('Erro ao buscar comércios:', err);
        if (ativo) setErro('Não foi possível carregar os comércios.');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  const comerciosExibidos = useMemo(() => {
    let lista = todosComercios;

    if (textoBusca.trim() !== '') {
      lista = lista.filter((item) =>
        item.name.toLowerCase().includes(textoBusca.toLowerCase())
      );
    }

    if (precoMaximoFiltro !== null) {
      lista = lista.filter((item) => (item.averageSpend ?? 0) <= precoMaximoFiltro);
    }
    if (categoriasFiltro !== null) {
      lista = lista.filter((item) =>
        item.category ? categoriasFiltro.includes(item.category) : false
      );
    }

    return lista;
  }, [todosComercios, textoBusca, precoMaximoFiltro, categoriasFiltro]);

  const handleSearchOnPage = (textoDigitado: string) => {
    setTextoBusca(textoDigitado);
  };

  const handleAplicarFiltro = ({ categorias, precoMaximo }: { categorias: string[] | null; precoMaximo: number | null }) => {
    setPrecoMaximoFiltro(precoMaximo);
    setCategoriasFiltro(categorias);
    setFiltroVisivel(false);
  };

  return (
    <SafeAreaView style={styles.safeAreaHome}>

      <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

      <Header onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        onSearch={handleSearchOnPage} />

      {carregando ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={Cores.Principal} />
        </View>
      ) : erro ? (
        <View style={{ padding: 20, alignItems: 'center' }}>
          <Text style={{ color: 'gray', textAlign: 'center' }}>{erro}</Text>
        </View>
      ) : (
        <FlatList
          data={comerciosExibidos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ComercioCard
              item={item}
              quantidadeAvaliacoes={avaliacoesPorComercio[Number(item.id)] ?? 0}
            />
          )}
          contentContainerStyle={styles.listContentHome}
          style={styles.listHome}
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
        activeTab="home"
        tipoUser='cliente' />

      <FiltroModal
        visible={filtroVisivel}
        onClose={() => setFiltroVisivel(false)}
        categoriasDisponiveis={nomesCategorias}
        onAplicar={handleAplicarFiltro}
      />

    </SafeAreaView>
  );
}