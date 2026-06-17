/**
 * detalhes.tsx
 *
 * Versão React Native (Expo) da tela de detalhes do restaurante.
 *
 * Ícones: @expo/vector-icons já vem incluso no Expo, não precisa instalar
 * nada a mais (resolve o "Cannot find module 'lucide-react'", que é uma
 * lib feita para web/React, não para React Native).
 *
 * Cole este conteúdo no lugar do seu arquivo src/app/detalhes/detalhes.tsx.
 * O types.ts continua exatamente o mesmo, ele não muda entre web e RN.
 */

import React from "react";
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
  TelaDetalhesProps,
  DEFAULT_RESTAURANT,
  formatCurrencyBRL,
} from "./tela_detalhes";

const COLORS = {
  navy: "#151b4d",
  navyLight: "#222b6e",
  bg: "#dde4f8",
  commentBg: "#cfdaf6",
  address: "#3658c0",
  muted: "#3a4a7a",
  accent: "#e9583f",
  navBg: "#2c3e84",
  white: "#ffffff",
};

interface StarRatingProps {
  rating: number;
  max?: number;
}

function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <View style={styles.starsRow}>
      {Array.from({ length: max }).map((_, index) =>
        index < rating ? (
          <AntDesign key={index} name="star" size={20} color={COLORS.accent} />
        ) : (
          <AntDesign key={index} name="star" size={20} color={COLORS.navy} />
        )
      )}
    </View>
  );
}

export default function TelaDetalhes({
  restaurant = DEFAULT_RESTAURANT,
  activeTab = "home",
  onProfilePress,
  onFilterPress,
  onHelpPress,
  onCommentsPress,
  onTabChange,
}: TelaDetalhesProps) {
  return (
    <View style={styles.screen}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Perfil"
          onPress={onProfilePress}
          style={styles.circleButton}
        >
          <Feather name="user" size={20} color={COLORS.navy} />
        </Pressable>

        <Pressable onPress={onFilterPress} style={styles.filterButton}>
          <Text style={styles.filterButtonText}>Filtrar</Text>
        </Pressable>

        <Pressable
          accessibilityLabel="Ajuda"
          onPress={onHelpPress}
          style={styles.circleButton}
        >
          <Feather name="help-circle" size={20} color={COLORS.navy} />
        </Pressable>
      </View>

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

        {/* Gasto médio */}
        <Text style={styles.averageSpend}>
          Com base nos registros, a média gasta por pessoa é:{"\n"}
          <Text style={styles.averageSpendValue}>
            {formatCurrencyBRL(restaurant.averageSpend)}
          </Text>
        </Text>
      </ScrollView>

      {/* Navegação inferior */}
      <View style={styles.nav}>
        <Pressable
          accessibilityLabel="Localização"
          onPress={() => onTabChange?.("location")}
          style={styles.navButton}
        >
          <Feather name="map-pin" size={20} color={COLORS.white} />
        </Pressable>

        <Pressable
          accessibilityLabel="Início"
          onPress={() => onTabChange?.("home")}
          style={[
            styles.navButton,
            styles.navButtonHome,
            activeTab === "home" && styles.navButtonHomeActive,
          ]}
        >
          <Feather
            name="home"
            size={22}
            color={activeTab === "home" ? COLORS.navy : COLORS.white}
          />
        </Pressable>

        <Pressable
          accessibilityLabel="Avisos"
          onPress={() => onTabChange?.("announcements")}
          style={styles.navButton}
        >
          <Feather name="volume-2" size={20} color={COLORS.white} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    backgroundColor: COLORS.navy,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  filterButton: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.navyLight,
    alignItems: "center",
    justifyContent: "center",
  },
  filterButtonText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 16,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 20,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardImage: {
    width: 112,
    height: 112,
    borderRadius: 12,
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 4,
  },
  restaurantName: {
    color: COLORS.navy,
    fontWeight: "700",
    fontSize: 18,
    lineHeight: 22,
  },
  restaurantAddress: {
    color: COLORS.address,
    fontSize: 14,
  },
  ratingWrapper: {
    marginTop: 4,
  },
  starsRow: {
    flexDirection: "row",
    gap: 4,
  },
  commentsLabelWrapper: {
    alignSelf: "flex-start",
  },
  commentsLabel: {
    color: COLORS.navy,
    fontWeight: "700",
    fontSize: 16,
  },
  commentsBox: {
    backgroundColor: COLORS.commentBg,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  commentLines: {
    flex: 1,
    gap: 6,
  },
  commentLine: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(21, 27, 77, 0.6)",
  },
  commentThumbWrapper: {
    width: 64,
    height: 64,
  },
  commentThumb: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  extraBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    backgroundColor: COLORS.navy,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.commentBg,
  },
  extraBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700",
  },
  averageSpend: {
    textAlign: "center",
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  averageSpendValue: {
    fontWeight: "700",
    color: COLORS.navy,
  },
  nav: {
    backgroundColor: COLORS.navBg,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 32,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  navButtonHome: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  navButtonHomeActive: {
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: COLORS.accent,
  },
});
