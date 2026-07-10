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

const descricao = async () => {
  // Navegar para a tela de detalhes do restaurante
  router.push('/cliente/detalhes/detalhes')
  };


export default function RestaurantesScreen({
  onProfilePress,
  onFilterPress,
  onHelpPress,
  onTabChange,
  activeTab,
}:Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.verdeEscuro} />

      {/* Header */}

      <Header onProfilePress={onProfilePress} 
        onFilterPress={onFilterPress}
        onHelpPress={onHelpPress}/>

      {/* List */}
      <FlatList
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard item={item} />}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />

      {/* Bottom Navigation */}
      <Footer onTabChange={onTabChange} 
      activeTab="home"/>
      
    </SafeAreaView>
  );
}

