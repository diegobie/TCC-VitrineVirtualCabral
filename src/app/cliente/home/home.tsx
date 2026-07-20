import React, {useState} from 'react';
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

import { styles } from './styles_home';
import {Cores} from '../../globais/cores';
import {Props} from '../../globais/props';
import { RESTAURANTS, Restaurant,} from '../../../bancoDeDados/lojas';
import Header from "../../componentes/header";
import Footer from '../../componentes/footer';
import FiltroModal from '../../componentes/FIltroModal';


function Stars({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <View style={styles.starsRow}>
      {Array.from({ length: max }).map((_, i) => (
        <Text
          key={i}
          style={[styles.star, i < rating ? styles.starFilled : styles.starEmpty]}
        >
          ★
        </Text>
      ))}
    </View>
  );
}

function RestaurantCard({ item }: { item: Restaurant }) {
  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.85} 
      onPress={() => router.push({
        pathname: '/cliente/detalhes/detalhes',
        params: { id: item.id }
      })}
    >
      <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Stars rating={item.rating} />
      </View>
    </TouchableOpacity>
  );
}

// const descricao = async () => {
//   // Navegar para a tela de detalhes do restaurante
//   router.push('/cliente/detalhes/detalhes')
//   };


export default function RestaurantesScreen({
  onProfilePress,
  onHelpPress,
  onTabChange,
  activeTab,
}:Props) {

  const [comerciosExibidos, setComerciosExibidos] = useState<Restaurant[]>(RESTAURANTS);
  const [filtroVisivel, setFiltroVisivel] = useState(false);
  
  const handleSearchOnPage = (textoDigitado: string)=>{
    if(textoDigitado.trim()===''){
      setComerciosExibidos(RESTAURANTS);
    }else{
      const listaFiltrada = RESTAURANTS.filter(restaurant =>
        restaurant.name.toLowerCase().includes(textoDigitado.toLowerCase())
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
        onSearch={handleSearchOnPage}/>

      {/* List */}
      <FlatList
        data={comerciosExibidos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard item={item} />}
        contentContainerStyle={styles.listContent}
        style={styles.list}
        ListEmptyComponent={()=>(
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ color: 'gray', textAlign: 'center' }}>
              Nenhum comércio encontrado com esse nome.
            </Text>
          </View>
        )}
      />

      {/* Bottom Navigation */}
      <Footer onTabChange={onTabChange} 
      activeTab="home"/>

      <FiltroModal {...({
        visible: filtroVisivel,
        onClose: () => setFiltroVisivel(false),
        onAplicar: handleAplicarFiltro,
      } as any)} />
      
    </SafeAreaView>
  );
}