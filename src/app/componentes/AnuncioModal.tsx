import {
  View,
  Text,
  Modal,
  Pressable,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";
import { Cores } from "../globais/cores";
import { anuncio } from "../../bancoDeDados/anuncios"; // ajuste o caminho conforme seu projeto
import { comercio } from "../../bancoDeDados/lojas"; // ajuste o caminho/nome do tipo

interface AnuncioModalProps {
  anuncio: anuncio | null;
  comercio: comercio | null;
  onClose: () => void;
}

export default function AnuncioModal({ anuncio, comercio, onClose }: AnuncioModalProps) {
  return (
    <Modal
      visible={anuncio !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
          {anuncio && (
            <>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                <Image
                  source={{ uri: anuncio.imagem }}
                  style={styles.modalImage}
                  resizeMode="cover"
                />
                <Text style={styles.modalTitulo}>{anuncio.titulo}</Text>
                <Text style={styles.modalComercio}>{comercio?.name}</Text>
                {comercio?.address && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                    <Feather name="map-pin" size={12} color="#8A8A8A" />
                    <Text style={styles.modalComercio}>{comercio.address}</Text>
                  </View>
                )}
                <Text style={styles.modalDescricao}>{anuncio.descricao}</Text>

                <View style={styles.precoRow}>
                  <Text style={{ color: Cores.rosaDestaques, fontWeight: 'bold', fontSize: 20 }}>
                    R$ {anuncio.precoPromo.toFixed(2)}
                  </Text>
                  <Text style={styles.precoAntigo}>
                    R$ {anuncio.precoAntigo.toFixed(2)}
                  </Text>
                </View>

                <Text style={styles.modalValidade}>
                  Válido até {new Date(anuncio.dataFim).toLocaleDateString('pt-BR')}
                </Text>
              </ScrollView>
              <TouchableOpacity style={styles.modalFechar} onPress={onClose}>
                <Text style={styles.modalFecharTexto}>Fechar</Text>
              </TouchableOpacity>
            </>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: Cores.fundo,
    borderRadius: 16,
    padding: 16,
    maxHeight: '80%',
  },
  scrollContent:{
    paddingBottom: 8,
  },
  modalImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 12,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Cores.marrom,
  },
  modalComercio: {
    fontSize: 13,
    color: 'gray',
    marginTop: 2,
    marginBottom: 8,
  },
  modalDescricao: {
    fontSize: 14,
    color: Cores.texto,
    marginBottom: 12,
  },
  precoRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  precoAntigo: {
    fontSize: 12,
    color: 'gray',
    textDecorationLine: 'line-through',
  },
  modalValidade: {
    fontSize: 12,
    color: 'gray',
    marginTop: 8,
  },
  modalFechar: {
    marginTop: 16,
    backgroundColor: Cores.laranjaPrincipal,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modalFecharTexto: {
    color: Cores.branco,
    fontWeight: 'bold',
  },
});