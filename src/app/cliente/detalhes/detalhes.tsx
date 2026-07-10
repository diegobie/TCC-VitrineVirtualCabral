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



interface StarRatingProps {
  rating: number;
  max?: number;
}

function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <View style={styles.starsRow}>
      {Array.from({ length: max }).map((_, index) =>
        index < rating ? (
          <AntDesign key={index} name="star" size={20} color={Cores.laranja} />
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

        {/* Prévia de comentários */}
        <Pressable onPress={onCommentsPress} style={styles.commentsLabelWrapper}>
          <Text style={styles.commentsLabel}>ver comentários:</Text>
        </Pressable>

        <View style={styles.commentsBox}>
          <View style={styles.commentLines}>
            {Array.from({ length: 6 }).map((_, index) => (
              <View key={index} style={styles.commentLine} />
            ))}
          </View>

          {restaurant.commentPreviewImageUrl && (
            <View style={styles.commentThumbWrapper}>
              <Image
                source={{ uri: restaurant.commentPreviewImageUrl }}
                style={styles.commentThumb}
              />
              {!!restaurant.extraPhotosCount && (
                <View style={styles.extraBadge}>
                  <Text style={styles.extraBadgeText}>
                    {restaurant.extraPhotosCount}+
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>

      </ScrollView>

      {/* Navegação inferior */}
      <Footer activeTab="home"
        onTabChange={onTabChange} />

    </View>
  );
}


