
import React from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Cores } from '../../globais/cores';
import { anuncio } from '../../bancoDeDados/anuncios';
import { comercio } from '../../bancoDeDados/lojas';
import { formatCurrencyBRL } from '../../globais/props';
import { router } from 'expo-router';

interface AnuncioModalProps {
  anuncio: anuncio | null;
  comercio: comercio | null;
  onClose: () => void;
}

function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

export default function AnuncioModal({
  anuncio,
  comercio,
  onClose,
}: AnuncioModalProps) {
  if (!anuncio) {
    return (
      <Modal
        visible={false}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <View />
      </Modal>
    );
  }

  return (
    <Modal
      visible={anuncio !== null}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <StatusBar backgroundColor="rgba(0,0,0,0.5)" barStyle="light-content" />

      <View style={estilos.overlay}>
        {/* Toque fora do modal para fechar */}
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />

        <View style={estilos.modal}>
          {/* Cabeçalho */}
          <View style={estilos.cabecalho}>
            <View style={estilos.indicador} />

            
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={estilos.conteudo}
          >
            {/* Imagem do anúncio */}
            <View style={estilos.imagemContainer}>
              <Image
                source={{ uri: anuncio.imagem }}
                style={estilos.imagem}
                resizeMode="cover"
              />

              <View style={estilos.etiqueta}>
                <Feather name="tag" size={12} color={Cores.branco} />
                <Text style={estilos.etiquetaTexto}>Oferta especial</Text>
              </View>
            </View>

            {/* Título e comércio */}
            <View style={estilos.secaoTitulo}>
              <Text style={estilos.titulo}>{anuncio.titulo}</Text>

              <View style={estilos.linhaComercio}>
                <View style={estilos.iconeComercio}>
                  <Feather
                    name="shopping-bag"
                    size={15}
                    color={Cores.Principal}
                  />
                </View>

                <View style={estilos.dadosComercio}>
                  <Pressable onPress={()=>{
                    onClose();
                    router.push({
                    pathname: '/cliente/detalhes',
                    params: {
                      id: String(comercio?.id),
                    },
                    }); }}>
                  <Text style={estilos.nomeComercio}>
                    {comercio?.name ?? 'Comércio'}
                  </Text>
                    </Pressable>
                  {comercio?.address ? (
                    <View style={estilos.linhaEndereco}>
                      <Feather
                        name="map-pin"
                        size={12}
                        color="#817872"
                      />
                      <Text style={estilos.endereco}>
                        {comercio.address}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </View>
            </View>

            {/* Preços */}
            <View style={estilos.caixaPreco}>
              <Text style={estilos.labelPreco}>Preço promocional</Text>

              <View style={estilos.linhaPreco}>
                <Text style={estilos.precoPromo}>
                  {formatCurrencyBRL(anuncio.precoPromo)}
                </Text>

                <Text style={estilos.precoAntigo}>
                  {formatCurrencyBRL(anuncio.precoAntigo)}
                </Text>
              </View>
            </View>

            {/* Descrição */}
            {anuncio.descricao ? (
              <View style={estilos.secao}>
                <Text style={estilos.tituloSecao}>Sobre a oferta</Text>
                <Text style={estilos.descricao}>
                  {anuncio.descricao}
                </Text>
              </View>
            ) : null}

            {/* Validade */}
            <View style={estilos.validade}>
              <View style={estilos.iconeValidade}>
                <Feather
                  name="calendar"
                  size={17}
                  color={Cores.Principal}
                />
              </View>

              <View style={estilos.dadosValidade}>
                <Text style={estilos.labelValidade}>
                  Validade da promoção
                </Text>
                <Text style={estilos.dataValidade}>
                  Até {formatarData(anuncio.dataFim)}
                </Text>
              </View>
            </View>
          </ScrollView>

          {/* Botão inferior */}
          <View style={estilos.rodape}>
            <TouchableOpacity
              style={estilos.botaoFecharPrincipal}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={estilos.textoBotaoFechar}>Fechar anúncio</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(24, 19, 16, 0.58)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 24,
  },

  modal: {
    width: '100%',
    maxWidth: 460,
    maxHeight: '90%',
    backgroundColor: '#FAF8F5',
    borderRadius: 20,
    overflow: 'hidden',
  },

  cabecalho: {
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAF8F5',
  },

  indicador: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#DED7D0',
  },

  botaoFechar: {
    position: 'absolute',
    right: 12,
    top: 7,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFEAE4',
  },

  conteudo: {
    paddingHorizontal: 16,
    paddingBottom: 18,
  },

  imagemContainer: {
    position: 'relative',
    marginBottom: 18,
  },

  imagem: {
    width: '100%',
    height: 190,
    borderRadius: 13,
    backgroundColor: '#EFEAE4',
  },

  etiqueta: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Cores.Destaques,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  etiquetaTexto: {
    color: Cores.branco,
    fontSize: 11,
    fontWeight: '700',
  },

  secaoTitulo: {
    marginBottom: 16,
  },

  titulo: {
    fontSize: 21,
    fontWeight: '700',
    color: Cores.marrom,
    lineHeight: 28,
  },

  linhaComercio: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    gap: 10,
  },

  iconeComercio: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EFE8E1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dadosComercio: {
    flex: 1,
  },

  nomeComercio: {
    color: Cores.marrom,
    fontSize: 13,
    fontWeight: '700',
  },

  linhaEndereco: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 4,
    marginTop: 4,
  },

  endereco: {
    flex: 1,
    color: '#817872',
    fontSize: 11,
    lineHeight: 16,
  },

  caixaPreco: {
    backgroundColor: Cores.branco,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EEE8E2',
    marginBottom: 18,
  },

  labelPreco: {
    fontSize: 11,
    color: '#817872',
    marginBottom: 5,
  },

  linhaPreco: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 9,
  },

  precoPromo: {
    color: Cores.Destaques,
    fontSize: 25,
    fontWeight: '800',
  },

  precoAntigo: {
    color: '#99918B',
    fontSize: 13,
    textDecorationLine: 'line-through',
  },

  secao: {
    marginBottom: 18,
  },

  tituloSecao: {
    color: Cores.marrom,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 7,
  },

  descricao: {
    color: Cores.texto,
    fontSize: 13,
    lineHeight: 21,
  },

  validade: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 11,
    backgroundColor: '#EFEAE4',
  },

  iconeValidade: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: Cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dadosValidade: {
    flex: 1,
  },

  labelValidade: {
    color: '#817872',
    fontSize: 11,
  },

  dataValidade: {
    color: Cores.marrom,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 3,
  },

  rodape: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: '#FAF8F5',
    borderTopWidth: 1,
    borderTopColor: '#EEE8E2',
  },

  botaoFecharPrincipal: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Cores.Principal,
    borderRadius: 10,
    paddingVertical: 13,
  },

  textoBotaoFechar: {
    color: Cores.branco,
    fontSize: 14,
    fontWeight: '700',
  },
});
