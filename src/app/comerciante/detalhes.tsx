
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { getComercioPorId, comercio } from '../../bancoDeDados/lojas';
import { getProdutosPorComercio, produto } from '../../bancoDeDados/produtos';
import Footer from '../componentes/footer';
import { Props } from '@/src/globais/props';
import { estilos } from '../../globais/styles';

function formatarPreco(valor: number) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function ProdutoCard({ item }: { item: produto }) {
  return (
    <View style={estilos.produtoCard}>
      <View style={estilos.iconeProduto}>
        <Feather name="package" size={22} color={Cores.Principal} />
      </View>

      <View style={estilos.produtoInfo}>
        <Text style={estilos.produtoNome} numberOfLines={2}>
          {item.descricao}
        </Text>

        {!!item.categoria && (
          <View style={estilos.categoriaBadge}>
            <Text style={estilos.categoriaTexto} numberOfLines={1}>
              {item.categoria}
            </Text>
          </View>
        )}
      </View>

      <Text style={estilos.produtoPreco}>
        {formatarPreco(item.preco)}
      </Text>
    </View>
  );
}

export default function ComercianteDetalhesScreen({
  onTabChange,
}: Props) {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [comercioAtual, setComercioAtual] = useState<comercio | null>(null);
  const [produtos, setProdutos] = useState<produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setCarregando(false);
      return;
    }

    let ativo = true;

    setCarregando(true);
    setErro(null);

    Promise.all([
      getComercioPorId(id),
      getProdutosPorComercio(id),
    ])
      .then(([comercioEncontrado, produtosEncontrados]) => {
        if (!ativo) return;

        setComercioAtual(comercioEncontrado);
        setProdutos(produtosEncontrados ?? []);
      })
      .catch((err) => {
        console.error('Erro ao buscar detalhes do comércio:', err);

        if (ativo) {
          setErro('Não foi possível carregar os detalhes do comércio.');
        }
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
      <SafeAreaView style={estilos.telaCarregando}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <ActivityIndicator size="large" color={Cores.Principal} />
        <Text style={estilos.textoCarregando}>
          Carregando seu comércio...
        </Text>
      </SafeAreaView>
    );
  }

  if (erro || !comercioAtual) {
    return (
      <SafeAreaView style={estilos.telaCarregando}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

        <View style={estilos.erroIcone}>
          <Feather name="alert-circle" size={32} color={Cores.Principal} />
        </View>

        <Text style={estilos.erroTitulo}>
          Não foi possível abrir o comércio
        </Text>

        <Text style={estilos.erroTexto}>
          {erro ?? 'Comércio não encontrado.'}
        </Text>

        <Pressable
          style={estilos.botaoVoltarErro}
          onPress={() => router.back()}
        >
          <Text style={estilos.botaoVoltarErroTexto}>Voltar</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProdutoCard item={item} />}
        contentContainerStyle={estilos.listaConteudo}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}

        ListHeaderComponent={
          <View>
            {/* Cabeçalho */}
            <View style={estilos.cabecalho}>
              <Pressable
                onPress={() => router.back()}
                style={estilos.botaoVoltar}
                hitSlop={8}
              >
                <Feather
                  name="arrow-left"
                  size={21}
                  color={Cores.Principal}
                />
              </Pressable>

              <View style={estilos.cabecalhoTexto}>
                <Text style={estilos.cabecalhoTitulo}>
                  Meu comércio
                </Text>
                <Text style={estilos.cabecalhoSubtitulo}>
                  Gerencie suas informações
                </Text>
              </View>

              {/* <View style={estilos.cabecalhoIcone}>
                <Feather
                  name="home"
                  size={21}
                  color={Cores.Principal}
                />
              </View> */}
            </View>

            {/* Cartão principal do comércio */}
            <View style={estilos.comercioCard}>
              <Image
                source={comercioAtual.image}
                style={estilos.comercioImagem}
                resizeMode="cover"
              />

              <View style={estilos.comercioConteudo}>
                <View style={estilos.statusLinha}>
                  <View style={estilos.statusPonto} />
                  <Text style={estilos.statusTexto}>
                    SEU ESTABELECIMENTO
                  </Text>
                </View>

                <Text style={estilos.comercioNome}>
                  {comercioAtual.name}
                </Text>

                {!!comercioAtual.address && (
                  <View style={estilos.infoLinha}>
                    <Feather
                      name="map-pin"
                      size={15}
                      color="#77716C"
                    />
                    <Text style={estilos.infoTexto}>
                      {comercioAtual.address}
                    </Text>
                  </View>
                )}

                {!!comercioAtual.category && (
                  <View style={estilos.infoLinha}>
                    <Feather
                      name="tag"
                      size={15}
                      color="#77716C"
                    />
                    <Text style={estilos.infoTexto}>
                      {comercioAtual.category}
                      {comercioAtual.subcategory
                        ? ` • ${comercioAtual.subcategory}`
                        : ''}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {/* Ações principais */}
            <Text style={estilos.secaoTitulo}>
              O que deseja fazer?
            </Text>

            <Pressable
              style={({ pressed }) => [
                estilos.acaoPrincipal,
                pressed && estilos.botaoPressionado,
              ]}
              onPress={() =>
                router.push({
                  pathname: '/comerciante/alterar',
                  params: {
                    id,
                    nome: comercioAtual.name,
                  },
                })
              }
            >
              <View style={estilos.acaoIconePrincipal}>
                <Feather name="edit-3" size={21} color="#FFFFFF" />
              </View>

              <View style={estilos.acaoTextoContainer}>
                <Text style={estilos.acaoTituloPrincipal}>
                  Alterar dados do comércio
                </Text>
                <Text style={estilos.acaoDescricaoPrincipal}>
                  Edite nome, endereço, foto e outras informações
                </Text>
              </View>

              <Feather name="chevron-right" size={22} color="#FFFFFF" />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                estilos.acaoSecundaria,
                pressed && estilos.botaoPressionado,
              ]}
              onPress={() =>
                router.push({
                  pathname: '/comerciante/produtos',
                  params: { idComercio: id },
                })
              }
            >
              <View style={estilos.acaoIconeSecundaria}>
                <Feather
                  name="package"
                  size={21}
                  color={Cores.Principal}
                />
              </View>

              <View style={estilos.acaoTextoContainer}>
                <Text style={estilos.acaoTituloSecundaria}>
                  Gerenciar produtos
                </Text>
                <Text style={estilos.acaoDescricaoSecundaria}>
                  Cadastre, edite e remova seus produtos e serviços
                </Text>
              </View>

              <Feather
                name="chevron-right"
                size={22}
                color="#8A827D"
              />
            </Pressable>

            {/* Resumo dos produtos */}
            <View style={estilos.secaoProdutos}>
              <View style={estilos.secaoProdutosTexto}>
                <Text style={estilos.secaoTitulo}>
                  Produtos e serviços
                </Text>
                <Text style={estilos.secaoSubtitulo}>
                  Uma prévia do que seu comércio oferece
                </Text>
              </View>

              <View style={estilos.contadorProdutos}>
                <Text style={estilos.contadorNumero}>
                  {produtos.length}
                </Text>
              </View>
            </View>

            <View style={estilos.listaCabecalho}>
              <Text style={estilos.listaCabecalhoTexto}>
                ITENS CADASTRADOS
              </Text>

              <Pressable
                style={estilos.verTodos}
                onPress={() =>
                  router.push({
                    pathname: '/comerciante/produtos',
                    params: { idComercio: id },
                  })
                }
              >
                <Text style={estilos.verTodosTexto}>Ver todos</Text>
                <Feather
                  name="arrow-up-right"
                  size={15}
                  color={Cores.Principal}
                />
              </Pressable>
            </View>
          </View>
        }

        ListEmptyComponent={
          <View style={estilos.vazioCard}>
            <View style={estilos.vazioIcone}>
              <Feather
                name="package"
                size={30}
                color={Cores.Principal}
              />
            </View>

            <Text style={estilos.vazioTitulo}>
              Sua vitrine está esperando!
            </Text>

            <Text style={estilos.vazioTexto}>
              Cadastre seus primeiros produtos ou serviços para deixar
              seu comércio mais completo.
            </Text>

            <Pressable
              style={estilos.botaoCadastrar}
              onPress={() =>
                router.push({
                  pathname: '/comerciante/produtos',
                  params: { idComercio: id },
                })
              }
            >
              <Feather name="plus" size={18} color="#FFFFFF" />
              <Text style={estilos.botaoCadastrarTexto}>
                Ver gerenciamento de produtos
              </Text>
            </Pressable>
          </View>
        }

        ListFooterComponent={<View style={{ height: 20 }} />}
      />

      <Footer
        activeTab="home"
        onTabChange={onTabChange}
        tipoUser="comerciante"
      />
    </SafeAreaView>
  );
}


