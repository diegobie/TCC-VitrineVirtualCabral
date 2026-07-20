import React, { useState } from 'react';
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
//import { RESTAURANTS as ANUNCIOS, Restaurant,} from '../../../bancoDeDados/lojas';
import { ANUNCIOS, Announcement } from '../../../bancoDeDados/anuncios';
import { RESTAURANTS, Restaurant,} from '../../../bancoDeDados/lojas';
import Header from "../../componentes/header";
import Footer from '../../componentes/footer';
import FiltroModal from '../../componentes/FIltroModal';

const restaurantesPorId: Record<string, string> = {};
RESTAURANTS.forEach((r) => {
  restaurantesPorId[r.id] = r.name;
});
function RestaurantCard({ item }: { item: Announcement }) {

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
    // onPress={() => router.push({
    //   pathname: '/cliente/detalhes/detalhes',
    //   params: { id: item.comercioId}
    // })}
    >
      <Image
        source={{ uri: item.imagem }}
        style={styles.cardImage}
        resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.titulo}</Text>
        <View style={styles.precoRow}>
          
          <Text style={{ color: Cores.rosaDestaques, fontWeight: 'bold' }}>
            R$ {item.precoPromo.toFixed(2)}
          </Text>
          <Text style={styles.precoAntigo}>
            {item.precoAntigo.toFixed(2)}
          </Text>
        </View>
        <Text style={styles.cardComercio}>
          {restaurantesPorId[item.comercioId] ?? 'Comércio não encontrado'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}



export default function RestaurantesScreen({
  onProfilePress,
  onHelpPress,
  onTabChange,
  activeTab,
}: Props) {

  const [comerciosExibidos, setComerciosExibidos] = useState<Announcement[]>(ANUNCIOS);
  const [filtroVisivel, setFiltroVisivel] = useState(false);

  const handleSearchOnPage = (textoDigitado: string) => {
    if (textoDigitado.trim() === '') {
      setComerciosExibidos(ANUNCIOS);
    } else {
      const listaFiltrada = ANUNCIOS.filter(restaurant =>
        restaurant.titulo.toLowerCase().includes(textoDigitado.toLowerCase())
      );
      setComerciosExibidos(listaFiltrada);
    }
  };

  const handleAplicarFiltro = ({ categorias, precoMaximo }: { categorias: string[]; precoMaximo: number }) => {
    // A filtragem por categoria/preço de verdade entra aqui quando
    // o objeto Restaurant tiver os campos correspondentes.
    console.log('Filtro aplicado:', categorias, precoMaximo);
    setFiltroVisivel(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.laranjaPrincipal} />

      {/* Header */}

      <Header onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        onSearch={handleSearchOnPage} />

      {/* List */}
      <FlatList
        data={comerciosExibidos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard item={item} />}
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

      {/* Bottom Navigation */}
      <Footer onTabChange={onTabChange}
        activeTab="anuncios" />

      <FiltroModal {...({
        visible: filtroVisivel,
        onClose: () => setFiltroVisivel(false),
        onAplicar: handleAplicarFiltro,
      } as any)} />

    </SafeAreaView>
  );
}