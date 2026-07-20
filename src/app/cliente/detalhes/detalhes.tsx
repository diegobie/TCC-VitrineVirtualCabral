import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";

import { Feather, AntDesign } from "@expo/vector-icons";

import {
  // TelaDetalhesProps,
  DEFAULT_RESTAURANT,
  formatCurrencyBRL,
} from "../../globais/props";

import { styles } from './styles_detalhes';
import { Cores } from '../../globais/cores';
import Header from "../../componentes/header";
import Footer from "../../componentes/footer";
import { Props } from "../../globais/props";
import { RESTAURANTS } from "../../../bancoDeDados/lojas";
import { useLocalSearchParams } from "expo-router";
import { COMENTARIOS } from '../../../bancoDeDados/comentarios';



interface StarRatingProps {
  rating: number;
  max?: number;
}

function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <View style={styles.starsRow}>
      {Array.from({ length: max }).map((_, index) =>
        index < rating ? (
          <AntDesign key={index} name="star" size={20} color={Cores.amarelo} />
        ) : (
          <AntDesign key={index} name="star" size={20} color={Cores.cinza} />
        )
      )}
    </View>
  );
}
export default function TelaDetalhes({
  activeTab = "home",
  onProfilePress,
  onFilterPress,
  onHelpPress,
  onCommentsPress,
  onTabChange,
}: Props) {
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurant = RESTAURANTS.find(r => r.id === id) ?? DEFAULT_RESTAURANT;

  const [mostrarTodos, setMostrarTodos] = useState(false);
  const comentariosFiltrados = COMENTARIOS.filter(c=>c.comercioId===restaurant.id);
  const comentariosExibidos = mostrarTodos ? comentariosFiltrados :comentariosFiltrados.slice(0,1);
  return (
    <View style={styles.screen}>
      {/* Cabeçalho */}
      <Header onProfilePress={onProfilePress}
        onFilterPress={onFilterPress}
        onHelpPress={onHelpPress} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Cartão do restaurante */}
        <View style={styles.card}>
          <Image
            source={{ uri: restaurant.imageUrl }}
            style={styles.cardImage}
          />
          <View style={styles.cardInfo}>
            <Text style={styles.restaurantName}>{restaurant.name}</Text>
            <Text style={styles.restaurantAddress}>{restaurant.address}</Text>
            <View style={styles.ratingWrapper}>
              <StarRating
                rating={restaurant.rating}
                max={restaurant.maxRating}
              />
            </View>
          </View>
        </View>

        
        {/* Gasto médio */}
        <Text style={styles.averageSpend}>
          Com base nos registros, a média gasta por pessoa é:{"\n"}
          <Text style={styles.averageSpendValue}>
            {formatCurrencyBRL(restaurant.averageSpend ?? 0)}
          </Text>
        </Text>

        {/* comentários */}
        <Text style={[styles.commentsLabel, { marginTop: 20, marginBottom: 10 }]}>
          Comentários dos Clientes:
        </Text>

        {comentariosFiltrados.length === 0 ? (
          <Text style={styles.semComentarios}>
            Nenhum comentário ainda.
          </Text>
        ) : (
          <View style={{ gap: 12, paddingHorizontal: 4 }}>
            {comentariosExibidos.map((comentario) => (
              <View key={comentario.id} style={[styles.commentsBox, {flexDirection: 'column', padding:16}]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 10 }}>
                  <View style={{ flex: 1 }}>
                    <StarRating rating={comentario.rating} />
                  </View>
                  <Text style={{ fontSize: 11, color: 'gray' }}>{comentario.data}</Text>
                </View>
                <Text style={{ color: '#444', lineHeight: 20 }}>{comentario.texto}</Text>
              </View>
            ))}

            {/* botão "ver mais" */}
            {comentariosFiltrados.length > 1 && (
              <Pressable 
                onPress={() => setMostrarTodos(!mostrarTodos)}
                style={styles.botaoComentarios}
              >
                <Text style={{ color: Cores.laranjaPrincipal, fontWeight: 'bold' }}>
                  {mostrarTodos ? "Ver menos" : `Ver mais (${comentariosFiltrados.length - 1})`}
                </Text>
                <Feather 
                  name={mostrarTodos ? "chevron-up" : "chevron-down"} 
                  size={16} 
                  color={Cores.amarelo} 
                />
              </Pressable>
            )}
          </View>
        )}

      </ScrollView>

      {/* Navegação inferior */}
      <Footer activeTab="home"
        onTabChange={onTabChange} />

    </View>
  );
}


