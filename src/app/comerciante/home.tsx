import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';

import { styles } from '../styles';
import { Cores } from '../globais/cores';
import { comercio, getComercios } from '../../bancoDeDados/lojas';

type MeuComercio = {
  id: string;
  name: string;
  image: any;
};

function mapComercios(comercios: comercio[]): MeuComercio[] {
  return comercios.slice(0, 2).map((comercio) => ({
    id: comercio.id,
    name: comercio.name,
    image: comercio.image,
  }));
}

type ComercianteHomeProps = {
  onHelpPress?: () => void;
  onComercioPress?: (comercio: MeuComercio) => void;
  onAddPress?: () => void;
  onProfilePress?: () => void;
  onAnunciosPress?: () => void;
  activeTab?: 'perfil' | 'adicionar' | 'anuncios';
};

function ComercioCard({
  item,
  onPress,
}: {
  item: MeuComercio;
  onPress?: (comercio: MeuComercio) => void;
}) {
  return (
    <Pressable style={styles.cardComerciante} onPress={() => onPress?.(item)}>
      <Image source={item.image} style={styles.cardImageComerciante} resizeMode="cover" />
      <Text style={styles.cardNameComerciante}>{item.name}</Text>
    </Pressable>
  );
}

export default function ComercianteHomeScreen({
  onHelpPress,
  onComercioPress,
  onAddPress,
  onProfilePress,
  onAnunciosPress,
  activeTab = 'adicionar',
}: ComercianteHomeProps) {
  const [meusComercios, setMeusComercios] = useState<MeuComercio[]>([]);
  const [carregando, setCarregando] = useState(true);

  const handleComercioPress = (comercioSelecionado: MeuComercio) => {
    if (onComercioPress) {
      onComercioPress(comercioSelecionado);
      return;
    }
    router.push({
      pathname: '/comerciante/detalhes',
      params: { id: comercioSelecionado.id },
    });
  };

  useEffect(() => {
    let ativo = true;

    getComercios()
      .then((comercios) => {
        if (ativo) {
          setMeusComercios(mapComercios(comercios));
        }
      })
      .catch((erro) => {
        console.error('Erro ao buscar comércios:', erro);
      })
      .finally(() => {
        if (ativo) {
          setCarregando(false);
        }
      });

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaComerciante}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

      {/* Header */}
      <View style={styles.headerComerciante}>
        <View style={styles.tituloPillComerciante}>
          <Text style={styles.tituloPillTextComerciante}>meus comércios</Text>
        </View>

        <Pressable
          accessibilityLabel="Ajuda"
          onPress={onHelpPress}
          style={styles.circleButtonComerciante}
        >
          <Feather name="help-circle" size={20} color={Cores.Principal} />
        </Pressable>
      </View>

      {/* Lista de comércios do comerciante */}
      {carregando ? (
        <View style={styles.emptyComerciante}>
          <ActivityIndicator color={Cores.Principal} />
        </View>
      ) : (
        <FlatList
          style={styles.listComerciante}
          data={meusComercios}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapperComerciante}
          contentContainerStyle={styles.listContentComerciante}
          renderItem={({ item }) => (
            <ComercioCard item={item} onPress={handleComercioPress} />
          )}
          ListEmptyComponent={() => (
            <View style={styles.emptyComerciante}>
              <Text style={styles.emptyTextComerciante}>
                Você ainda não cadastrou nenhum comércio.
              </Text>
            </View>
          )}
          ListFooterComponent={() => (
            <Pressable style={styles.addCardComerciante} onPress={onAddPress}>
              <Feather name="plus" size={28} color={Cores.Principal} />
              <Text style={styles.addCardTextComerciante}>adicionar comércio</Text>
            </Pressable>
          )}
        />
      )}

      {/* Bottom Navigation */}
      <View style={styles.bottomNavHome}>
        <Pressable
          accessibilityLabel="Perfil"
          onPress={onProfilePress}
          style={[
            styles.navBtnHome,
            activeTab === 'perfil' && styles.navBtnActiveHome,
          ]}
        >
          <Feather name="user" size={22} color={Cores.branco} style={styles.navIconHome} />
        </Pressable>

        <Pressable
          accessibilityLabel="Adicionar comércio"
          onPress={onAddPress}
          style={[
            styles.navBtnHome,
            activeTab === 'adicionar' && styles.navBtnActiveHome,
          ]}
        >
          <Feather name="plus" size={22} color={Cores.branco} style={styles.navIconHome} />
        </Pressable>

        <Pressable
          accessibilityLabel="Anúncios"
          onPress={onAnunciosPress}
          style={[
            styles.navBtnHome,
            activeTab === 'anuncios' && styles.navBtnActiveHome,
          ]}
        >
          <Feather name="volume-2" size={22} color={Cores.branco} style={styles.navIconHome} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}