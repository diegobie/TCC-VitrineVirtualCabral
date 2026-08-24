import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { Feather, AntDesign } from "@expo/vector-icons";

import {
  DEFAULT_RESTAURANT,
  formatCurrencyBRL,
} from "../../globais/props";

import { styles } from '../../styles';
import { Cores } from '../../globais/cores';
import Header from "../../componentes/header";
import Footer from "../../componentes/footer";
import { Props } from "../../globais/props";
import { getComercioPorId, comercio } from "../../../bancoDeDados/lojas";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { getComentariosPorComercio, comentario } from '../../../bancoDeDados/comentarios';
import { getProdutosPorComercio, produto } from '../../../bancoDeDados/produtos';
import { getQuantidadeAvaliacoes } from "@/src/bancoDeDados/avaliacoes";



interface StarRatingProps {
  rating: number;
  max?: number;
}

function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <View style={styles.starsRowDetalhes}>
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

function ProdutoCard({ item }: { item: produto }) {
  return (
    <View style={styles.produtoCardDetalhes}>
      <Text style={styles.produtoCategoriaDetalhes}>{item.categoria}</Text>
      <Text style={styles.produtoDescricaoDetalhes} numberOfLines={2}>
        {item.descricao}
      </Text>
      <Image
              source={{ uri: item.imagem }}
              style={styles.cardImageAnuncios}
              resizeMode="cover" />
      <Text style={styles.produtoPrecoDetalhes}>
        {formatCurrencyBRL(item.preco)}
      </Text>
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

  const [restaurant, setRestaurant] = useState<comercio | typeof DEFAULT_RESTAURANT>(DEFAULT_RESTAURANT);
  const [comentariosFiltrados, setComentariosFiltrados] = useState<comentario[]>([]);
  const [produtos, setProdutos] = useState<produto[]>([]);
  const [quantidadeAvaliacoes, setQuantidadeAvaliacoes] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [mostrarTodos, setMostrarTodos] = useState(false);

  useEffect(() => {
    if (!id) return;
    let ativo = true;

    setCarregando(true);
    Promise.all([
      getComercioPorId(id),
      getComentariosPorComercio(id),
      getProdutosPorComercio(id),
      getQuantidadeAvaliacoes(id),
    ])
      .then(([comercioEncontrado, comentarios, listaProdutos, quantidade]) => {
        if (!ativo) return;
        setRestaurant(comercioEncontrado ?? DEFAULT_RESTAURANT);
        setComentariosFiltrados(comentarios);
        setProdutos(listaProdutos);
        setQuantidadeAvaliacoes(quantidade);
      })
      .catch((err) => {
        console.error('Erro ao buscar detalhes do comércio:', err);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [id]);

  const comentariosExibidos = mostrarTodos ? comentariosFiltrados : comentariosFiltrados.slice(0, 1);

  if (carregando) {
    return (
      <View style={[styles.screenDetalhes, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Cores.Principal} />
      </View>
    );
  }

  return (
    <View style={styles.screenDetalhes}>

      {/* Cabeçalho */}
      <Header onProfilePress={onProfilePress}
        onFilterPress={onFilterPress}
        onHelpPress={onHelpPress} />


      <ScrollView contentContainerStyle={styles.contentDetalhes}>
        {/* Cartão do restaurante */}
        <View style={styles.cardDetalhes}>
          <Image
            source={{ uri: restaurant.imageUrl }}
            style={styles.cardImageDetalhes}
          />
          <View style={styles.cardInfo}>
            <Text style={styles.restaurantNameDetalhes}>{restaurant.name}</Text>
            {/* botão fechar  */}
            <Pressable
              onPress={() => router.back()}
              accessibilityLabel="Fechar"
              style={styles.botaoFecharDetalhes}
            >
              <Feather name="x" size={22} color={Cores.branco} />
            </Pressable>
            <Text style={styles.restaurantAddressDetalhes}>{restaurant.address}</Text>
            <View style={[styles.ratingWrapperDetalhes, { flexDirection: 'row', alignItems: 'center', gap: 6 }]}>
              <StarRating
                rating={restaurant.rating}
                max={restaurant.maxRating}
              />
              <Text style={styles.quantAvaliacoes}>({quantidadeAvaliacoes})</Text>
            </View>
          </View>
        </View>
        {/* botão avaliar */}
        <Pressable
          style={styles.botaoAvaliarDetalhes}
          onPress={() =>
            router.push({
              pathname: '/cliente/avaliar/avaliar',
              params: { id, nome: restaurant.name },
            })
          }
        >
          <Feather name="star" size={16} color={Cores.branco} />
          <Text style={styles.botaoAvaliarTextoDetalhes}>Avaliar estabelecimento</Text>
        </Pressable>

        {/* Gasto médio */}
        <Text style={styles.averageSpendDetalhes}>
          Com base nos registros, a média gasta por pessoa é:{"\n"}
          <Text style={styles.averageSpendValueDetalhes}>
            {formatCurrencyBRL(restaurant.averageSpend ?? 0)}
          </Text>
        </Text>

        {/* Carrossel de produtos */}
        {produtos.length > 0 && (
          <>
            <Text style={[styles.commentsLabelDetalhes, { marginTop: 20, marginBottom: 10 }]}>
              Produtos:
            </Text>
            <FlatList
              data={produtos}
              keyExtractor={(item) => String(item.id)}
              renderItem={({ item }) => <ProdutoCard item={item} />}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingHorizontal: 4 }}
            />
          </>
        )}

        {/* comentários */}
        <Text style={[styles.commentsLabelDetalhes, { marginTop: 20, marginBottom: 10 }]}>
          Comentários dos Clientes:
        </Text>

        {comentariosFiltrados.length === 0 ? (
          <Text style={styles.semComentariosDetalhes}>
            Nenhum comentário ainda.
          </Text>
        ) : (
          <View style={{ gap: 12, paddingHorizontal: 4 }}>
            {comentariosExibidos.map((comentario) => (
              <View key={comentario.id} style={[styles.commentsBoxDetalhes, { flexDirection: 'column', padding: 16 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 10 }}>
                  <View style={{ flex: 1 }}>
                    <StarRating rating={comentario.rating} />
                  </View>
                  <Text style={{ fontSize: 11, color: 'gray' }}>{new Date(comentario.createdAt).toLocaleDateString('pt-BR')}</Text>
                </View>
                <Text style={{ color: '#444', lineHeight: 20 }}>{comentario.texto}</Text>
              </View>
            ))}

            {/* botão "ver mais" */}
            {comentariosFiltrados.length > 1 && (
              <Pressable
                onPress={() => setMostrarTodos(!mostrarTodos)}
                style={styles.botaoComentariosDetalhes}
              >
                <Text style={{ color: Cores.Destaques, fontWeight: 'bold' }}>
                  {mostrarTodos ? "Ver menos" : `Ver mais (${comentariosFiltrados.length - 1})`}
                </Text>
                <Feather
                  name={mostrarTodos ? "chevron-up" : "chevron-down"}
                  size={16}
                  color={Cores.Destaques}
                />
              </Pressable>
            )}
          </View>
        )}

      </ScrollView>

      {/* Navegação inferior */}
      <Footer activeTab="home"
        onTabChange={onTabChange} />

    </View >
  );
}


