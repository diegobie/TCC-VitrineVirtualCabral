import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Image,
} from 'react-native';

import { styles, COLORS } from './styles_inicial';

interface Restaurant {
  id: string;
  name: string;
  rating: number;
  image: { uri: string } | number;
}

const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'comida Boa\nrestaurante',
    rating: 4,
    image: {
      uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
    },
  },
  {
    id: '2',
    name: 'Sol & neve\nSorveteria',
    rating: 4,
    image: {
      uri: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&q=80',
    },
  },
];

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
    <TouchableOpacity style={styles.card} activeOpacity={0.85}>
      <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Stars rating={item.rating} />
      </View>
    </TouchableOpacity>
  );
}

export default function RestaurantesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.navyDark} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn}>
          <Text style={styles.headerIcon}>👤</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Filtrar</Text>
        </View>

        <TouchableOpacity style={styles.headerBtn}>
          <Text style={styles.headerIcon}>❓</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard item={item} />}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn}>
          <Text style={styles.navIcon}>📍</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navBtn, styles.navBtnActive]}>
          <Text style={styles.navIcon}>🏠</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navBtn}>
          <Text style={styles.navIcon}>📢</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

