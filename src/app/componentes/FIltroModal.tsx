import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
} from "react-native";
import React, { useState } from "react";
import Slider from '@react-native-community/slider';
import { Cores } from "../globais/cores";
import { Feather } from "@expo/vector-icons";

type FiltroModalProps = {
  visible: boolean;
  onClose: () => void;
  onAplicar?: (params: { categorias: string[]; precoMaximo: number }) => void;
  precoInicial?: number;
  precoMinimoRange?: number;
  precoMaximoRange?: number;
};


export default function FiltroModal({
  visible,
  onClose,
  onAplicar,
  precoInicial = 100,
  precoMinimoRange = 0,
  precoMaximoRange = 300,
}: FiltroModalProps) {
  const [preco, setPreco] = useState(precoInicial);

  const [categorias] = useState<string[]>([]);

  const handleFiltrar = () => {
    onAplicar?.({ categorias: categorias ?? [], precoMaximo: preco });
  };

  const precoFormatado = preco.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.titulo}>Filtrar</Text>

          <Text style={styles.precoTexto}>
            preço até: R$ <Text style={styles.precoValor}>{precoFormatado}</Text>
          </Text>

          <Slider style={styles.slider}
            minimumValue={precoMinimoRange}
            maximumValue={precoMaximoRange}
            step={5}
            value={preco}
            onValueChange={setPreco}
            minimumTrackTintColor={Cores.branco}
            maximumTrackTintColor="rgba(255,255,255,0.35)"
            thumbTintColor={Cores.amarelo}
          />
          
          <View style={styles.rangeLabels}>
            <Text style={styles.rangeLabelText}>R$ {precoMinimoRange}</Text>
            <Text style={styles.rangeLabelText}>R$ {precoMaximoRange}</Text>
          </View>
        

          <Pressable style={styles.filtrarButton} onPress={handleFiltrar}>
            <Text style={styles.filtrarButtonText}>filtrar comércios</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: 260,
    backgroundColor: Cores.laranjaPrincipal,
    borderRadius: 16,
    padding: 20,
  },
  titulo: {
    color: Cores.branco,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },

  precoTexto: {
    color: Cores.branco,
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
  },
  precoValor: {
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  slider: {
    width: "100%",
    height: 36,
    marginTop: 8,
  },
  rangeLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -4,
    marginBottom: 16,
  },
  rangeLabelText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
  },
  filtrarButton: {
    backgroundColor: Cores.amarelo,
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: "center",
  },
  filtrarButtonText: {
    color: Cores.branco,
    fontWeight: "700",
    fontSize: 13,
  },
});