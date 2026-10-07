import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { styles } from '../../globais/styles';
import { Cores } from '../../globais/cores';
import { getComercioPorId, comercio } from '../../bancoDeDados/lojas';
import { getProdutosPorComercio, produto } from '../../bancoDeDados/produtos';

function formatarPreco(valor: number) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function ProdutoCard({ item }: { item: produto }) {
  return (
    <View style={styles.cardDetalhes}>
      <View style={styles.cardInfo}>
        <Text style={styles.restaurantNameDetalhes} numberOfLines={2}>
          {item.descricao}
        </Text>
        <Text style={styles.restaurantAddressDetalhes}>{item.categoria}</Text>
        <Text style={styles.averageSpendValueDetalhes}>{formatarPreco(item.preco)}</Text>
        <Text style={styles.restaurantAddressDetalhes}>
          Estoque: {item.estoque}
        </Text>
      </View>
    </View>
  );
}

export default function ComercianteDetalhesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [comercioAtual, setComercioAtual] = useState<comercio | null>(null);
  const [produtos, setProdutos] = useState<produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let ativo = true;

    Promise.all([getComercioPorId(id), getProdutosPorComercio(id)])
      .then(([comercioEncontrado, produtosEncontrados]) => {
        if (!ativo) return;
        setComercioAtual(comercioEncontrado);
        setProdutos(produtosEncontrados);
      })
      .catch((err) => {
        console.error('Erro ao buscar detalhes do comércio:', err);
        if (ativo) setErro('Não foi possível carregar os detalhes.');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [id]);

  if (carregando) {
    return (
      <SafeAreaView style={styles.screenDetalhes}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={Cores.Principal} />
        </View>
      </SafeAreaView>
    );
  }

  if (erro || !comercioAtual) {
    return (
      <SafeAreaView style={styles.screenDetalhes}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ color: 'gray', textAlign: 'center' }}>
            {erro ?? 'Comércio não encontrado.'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screenDetalhes}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProdutoCard item={item} />}
        contentContainerStyle={styles.contentDetalhes}
        ListHeaderComponent={() => (
          <View>
            <Pressable onPress={() => router.push('/comerciante/home')} style={{ marginBottom: 12 }}>
              <Feather name="arrow-left" size={24} color={Cores.marrom} />
            </Pressable>

            {/* Card do comércio */}
            <View style={styles.cardDetalhes}>
              <Image
                source={comercioAtual.image}
                style={styles.cardImageDetalhes}
                resizeMode="cover"
              />
              <View style={styles.cardInfo}>
                <Text style={styles.restaurantNameDetalhes}>{comercioAtual.name}</Text>
                {comercioAtual.address && (
                  <Text style={styles.restaurantAddressDetalhes}>{comercioAtual.address}</Text>
                )}
                {comercioAtual.category && (
                  <Text style={styles.restaurantAddressDetalhes}>
                    {comercioAtual.subcategory
                      ? `${comercioAtual.category} • ${comercioAtual.subcategory}`
                      : comercioAtual.category}
                  </Text>
                )}
              </View>
            </View>

            {/* Botão: Alterar dados do comércio */}
            <Pressable
              style={styles.botaoAvaliarDetalhes}
              onPress={() =>
                router.push({
                  pathname: '/comerciante/alterar',
                  params: { id, nome: comercioAtual.name },
                })
              }
            >
              <Feather name="edit" size={16} color={Cores.branco} />
              <Text style={styles.botaoAvaliarTextoDetalhes}>Alterar dados</Text>
            </Pressable>

            {/* Botão: Gerenciar produtos ← NOVO */}
            <Pressable
              style={[
                styles.botaoAvaliarDetalhes,
                { backgroundColor: Cores.Destaques, marginTop: 10 },
              ]}
              onPress={() =>
                router.push({
                  pathname: '/comerciante/produtos',
                  params: { idComercio: id },
                })
              }
            >
              <Feather name="package" size={16} color={Cores.branco} />
              <Text style={styles.botaoAvaliarTextoDetalhes}>Gerenciar produtos</Text>
            </Pressable>

            {/* Título da lista de prévia */}
            <Text style={[styles.commentsLabelDetalhes, { marginTop: 20, marginBottom: 8 }]}>
              Produtos e serviços
            </Text>
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/comerciante/produtos', // ← corrigido (era /cliente/produtos)
                  params: { idComercio: id },
                })
              }
            >
              <Text style={{ color: Cores.Destaques, fontWeight: 'bold', fontSize: 13 }}>
                Ver todos ({produtos.length})
              </Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={styles.semComentariosDetalhes}>
            Nenhum produto ou serviço cadastrado ainda.
          </Text>
        )}
      />
    </SafeAreaView>
  );
}