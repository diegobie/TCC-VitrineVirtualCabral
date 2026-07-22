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
import {COMERCIOS, comercio,} from '../../../bancoDeDados/lojas';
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

function ComercioCard({ item }: { item: comercio }) {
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

export default function TelaComercios({
  onProfilePress,
  onHelpPress,
  onTabChange,
  activeTab,
}:Props) {

  const [comerciosExibidos, setComerciosExibidos] = useState<comercio[]>(COMERCIOS);
  const [filtroVisivel, setFiltroVisivel] = useState(false);
  
  const handleSearchOnPage = (textoDigitado: string)=>{
    if(textoDigitado.trim()===''){
      setComerciosExibidos(COMERCIOS);
    }else{
      const listaFiltrada = COMERCIOS.filter(restaurant =>
        restaurant.name.toLowerCase().includes(textoDigitado.toLowerCase())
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

      {/* Header */}

      <Header onProfilePress={onProfilePress} 
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        onSearch={handleSearchOnPage}/>

      {/* List */}
      <FlatList
        data={comerciosExibidos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ComercioCard item={item} />}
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