
import React, { useEffect, useState, memo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StatusBar,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { comercio, getComercios } from '../../bancoDeDados/lojas';
import Footer from '../componentes/footer';
import { Props } from '../../globais/props';
import HeaderPadrao from '../componentes/header_padrao';
import {estilosHomeComerciante} from '../../globais/styles';

type MeuComercio = {
  id: string;
  name: string;
  image: any;
};

function mapComercios(comercios: comercio[]): MeuComercio[] {
  return comercios.map((comercio) => ({
    id: String(comercio.id),
    name: comercio.name,
    image: comercio.image,
  }));
}

const ComercioCard = memo(function ComercioCard({
  item,
  onPress,
}: {
  item: MeuComercio;
  onPress: (item: MeuComercio) => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        estilosHomeComerciante.card,
        pressed && estilosHomeComerciante.cardPressionado,
      ]}
      onPress={() => onPress(item)}
    >
      <Image
        source={item.image}
        style={estilosHomeComerciante.imagem}
        resizeMode="cover"
      />

      <View style={estilosHomeComerciante.cardConteudo}>
        <Text style={estilosHomeComerciante.nomeComercio} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={estilosHomeComerciante.verDetalhes}>
          <Text style={estilosHomeComerciante.verDetalhesTexto}>Ver detalhes</Text>
          <Feather
            name="chevron-right"
            size={15}
            color={Cores.Destaques}
          />
        </View>
      </View>
    </Pressable>
  );
});

export default function ComercianteHomeScreen({
  onHelpPress,
  onTabChange,
}: Props) {
  const [meusComercios, setMeusComercios] = useState<MeuComercio[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregarComercios() {
      try {
        const lista = await getComercios();

        if (ativo) {
          setMeusComercios(mapComercios(lista ?? []));
          setErro(false);
        }
      } catch (error) {
        console.error('Erro ao buscar comércios:', error);

        if (ativo) {
          setErro(true);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarComercios();

    return () => {
      ativo = false;
    };
  }, []);

  const handleComercioPress = (item: MeuComercio) => {
    router.push({
      pathname: '/comerciante/detalhes',
      params: { id: item.id },
    });
  };

  const handleAddPress = () => {
    router.push('/comerciante/adicionar');
  };

  const renderComercio = ({ item }: { item: MeuComercio }) => (
    <ComercioCard item={item} onPress={handleComercioPress} />
  );

  return (
    <SafeAreaView style={estilosHomeComerciante.tela}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Cores.Principal}
      />

      <HeaderPadrao
        titulo="Meus comércios"
        onHelpPress={onHelpPress}
      />

      {carregando ? (
        <View style={estilosHomeComerciante.estadoCentral}>
          <ActivityIndicator size="large" color={Cores.Principal} />
          <Text style={estilosHomeComerciante.estadoTexto}>
            Carregando seus comércios...
          </Text>
        </View>
      ) : erro ? (
        <View style={estilosHomeComerciante.estadoCentral}>
          <Feather
            name="alert-circle"
            size={32}
            color={Cores.Principal}
          />
          <Text style={estilosHomeComerciante.estadoTitulo}>
            Não foi possível carregar os comércios.
          </Text>
          <Pressable
            style={estilosHomeComerciante.botaoTentarNovamente}
            onPress={() => {
              setCarregando(true);
              setErro(false);

              getComercios()
                .then((lista) => {
                  setMeusComercios(mapComercios(lista ?? []));
                })
                .catch((error) => {
                  console.error(error);
                  setErro(true);
                })
                .finally(() => setCarregando(false));
            }}
          >
            <Text style={estilosHomeComerciante.botaoTentarTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={meusComercios}
          keyExtractor={(item) => item.id}
          renderItem={renderComercio}
          numColumns={2}
          columnWrapperStyle={estilosHomeComerciante.linha}
          contentContainerStyle={estilosHomeComerciante.lista}
          showsVerticalScrollIndicator={false}
          initialNumToRender={6}
          maxToRenderPerBatch={6}
          windowSize={5}
          removeClippedSubviews
          ListHeaderComponent={
            <View>
              <Text style={estilosHomeComerciante.saudacao}>
                Gerencie seus estabelecimentos
              </Text>
              <Text style={estilosHomeComerciante.subtitulo}>
                Acesse os dados de cada comércio ou cadastre um novo.
              </Text>

              <Pressable
                style={({ pressed }) => [
                  estilosHomeComerciante.botaoAdicionar,
                  pressed && estilosHomeComerciante.cardPressionado,
                ]}
                onPress={handleAddPress}
              >
                <View style={estilosHomeComerciante.iconeAdicionar}>
                  <Feather
                    name="plus"
                    size={23}
                    color={Cores.Destaques}
                  />
                </View>

                <View style={estilosHomeComerciante.adicionarTextoContainer}>
                  <Text style={estilosHomeComerciante.adicionarTitulo}>
                    Adicionar comércio
                  </Text>
                  <Text style={estilosHomeComerciante.adicionarSubtitulo}>
                    Cadastre um novo estabelecimento
                  </Text>
                </View>

                <Feather
                  name="chevron-right"
                  size={20}
                  color={Cores.Destaques}
                />
              </Pressable>

              <View style={estilosHomeComerciante.tituloLista}>
                <Text style={estilosHomeComerciante.tituloSecao}>
                  Seus estabelecimentos
                </Text>

                <View style={estilosHomeComerciante.contador}>
                  <Text style={estilosHomeComerciante.contadorTexto}>
                    {meusComercios.length}
                  </Text>
                </View>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={estilosHomeComerciante.vazio}>
              <Feather
                name="home"
                size={34}
                color={Cores.Principal}
              />
              <Text style={estilosHomeComerciante.vazioTitulo}>
                Você ainda não tem comércios
              </Text>
              <Text style={estilosHomeComerciante.vazioTexto}>
                Use o botão acima para cadastrar seu primeiro estabelecimento.
              </Text>
            </View>
          }
          ListFooterComponent={<View style={{ height: 16 }} />}
        />
      )}

      <Footer
        onTabChange={onTabChange}
        activeTab="home"
        tipoUser="comerciante"
      />
    </SafeAreaView>
  );
}

