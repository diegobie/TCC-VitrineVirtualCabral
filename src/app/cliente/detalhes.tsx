import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  FlatList,
  Dimensions,
  ActivityIndicator,
} from "react-native";

import { Feather, AntDesign } from "@expo/vector-icons";

import {
  DEFAULT_RESTAURANT,
  formatCurrencyBRL,
} from "../globais/props";

import { styles } from '../styles';
import { Cores } from '../globais/cores';
import Header from "../componentes/header";
import Footer from "../componentes/footer";
import { Props } from "../globais/props";
import { getComercioPorId, getFotosComercio, comercio } from "../../bancoDeDados/lojas";
import { router, useLocalSearchParams } from "expo-router";
import { getComentariosPorComercio, comentario } from '../../bancoDeDados/comentarios';
import { getProdutosPorComercio, produto } from '../../bancoDeDados/produtos';
import { getQuantidadeAvaliacoes } from "@/src/bancoDeDados/avaliacoes";

const { width: LARGURA_TELA } = Dimensions.get('window');

interface StarRatingProps {
  rating: number;
  max?: number;
}

function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <View style={styles.starsRowDetalhes}>
      {Array.from({ length: max }).map((_, index) =>
        index < rating ? (
          <AntDesign key={index} name="star" size={18} color={Cores.amarelo} />
        ) : (
          <AntDesign key={index} name="star" size={18} color={Cores.cinza} />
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
        resizeMode="cover"
      />
      <Text style={styles.produtoPrecoDetalhes}>
        {formatCurrencyBRL(item.preco)}
      </Text>
    </View>
  );
}

export default function TelaDetalhes({
  onProfilePress,
  onFilterPress,
  onHelpPress,
  onTabChange,
}: Props) {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [restaurant, setRestaurant] = useState<comercio | typeof DEFAULT_RESTAURANT>(DEFAULT_RESTAURANT);
  const [fotosCarrossel, setFotosCarrossel] = useState<string[]>([]);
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
      getFotosComercio(id),
      getComentariosPorComercio(id),
      getProdutosPorComercio(id),
      getQuantidadeAvaliacoes(id),
    ])
      .then(([comercioEncontrado, fotosExtras, comentarios, listaProdutos, quantidade]) => {
        if (!ativo) return;

        const comercioAtual = comercioEncontrado ?? DEFAULT_RESTAURANT;
        setRestaurant(comercioAtual);

        // Monta a lista do carrossel: Foto principal primeiro + fotos extras depois
        const listaFotos: string[] = [];
        if (comercioAtual.imageUrl) {
          listaFotos.push(comercioAtual.imageUrl);
        }
        fotosExtras.forEach(f => {
          if (f.url && !listaFotos.includes(f.url)) {
            listaFotos.push(f.url);
          }
        });
        setFotosCarrossel(listaFotos);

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
      {/* Cabeçalho superior do app */}
      <Header
        onProfilePress={onProfilePress}
        onFilterPress={onFilterPress}
        onHelpPress={onHelpPress}
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>

        {/* ================= SEÇÃO SUPERIOR DO COMÉRCIO ================= */}
        <View style={{ paddingTop: 16 }}>

          <View style={{ paddingLeft: 10 }}>
            <Pressable onPress={() => router.push(
              '/cliente/home')} style={{ marginBottom: 12 }}>
              <Feather name="arrow-left" size={24} color={Cores.marrom} />
            </Pressable>
          </View>


          {/* 1. Nome no lado esquerdo superior + Estrelas no lado direito + Botão Fechar */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingHorizontal: 16,
            marginBottom: 12
          }}>
            {/* Nome do comércio */}
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: Cores.Principal }}>
                {restaurant.name}
              </Text>
            </View>

            {/* Estrelas + Quantidade e Botão Fechar */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ alignItems: 'flex-end' }}>
                <StarRating rating={restaurant.rating} max={restaurant.maxRating} />
                <Text style={{ fontSize: 12, color: 'gray', marginTop: 2 }}>
                  ({quantidadeAvaliacoes} avaliações)
                </Text>
              </View>

            </View>
          </View>

          {/* 2. Carrossel de Fotos cobrindo toda a largura da tela */}
          {fotosCarrossel.length > 0 ? (
            <FlatList
              data={fotosCarrossel}
              keyExtractor={(item, index) => `${item}-${index}`}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item }}
                  style={{
                    width: LARGURA_TELA,
                    height: 220,
                  }}
                  resizeMode="cover"
                />
              )}
            />
          ) : (
            <View style={{
              width: LARGURA_TELA,
              height: 200,
              backgroundColor: '#EEE',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Feather name="image" size={40} color="#AAA" />
            </View>
          )}

          {/* 3. Endereço abaixo das fotos */}
          {restaurant.address && (
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 12, gap: 6 }}>
              <Feather name="map-pin" size={16} color={Cores.Principal} />
              <Text style={{ fontSize: 14, color: '#555', flex: 1 }}>
                {restaurant.address}
              </Text>
            </View>
          )}

        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {/* Botão avaliar */}
          <Pressable
            style={[styles.botaoAvaliarDetalhes, { marginTop: 16 }]}
            onPress={() =>
              router.push({
                pathname: '/cliente/avaliar',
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

          {/* Comentários */}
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

              {/* Botão "ver mais" */}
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
        </View>

      </ScrollView>

      {/* Navegação inferior */}
      <Footer
        activeTab="home"
        onTabChange={onTabChange}
        tipoUser='cliente'
      />
    </View>
  );
}