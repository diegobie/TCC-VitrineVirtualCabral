import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
} from "react-native";
import React, { useState } from "react";
import { Cores } from "../globais/cores";
import { Feather } from "@expo/vector-icons";

type FiltroModalProps = {
  visible: boolean;
  onClose: () => void;
  onAplicar?: (params: { categorias: string[]; precoMaximo: number }) => void;
  precoInicial?: number;
  incremento?: number;
};


export default function FiltroModal({
  visible,
  onClose,
  onAplicar,
  precoInicial = 100,
  incremento = 20,
}: FiltroModalProps) {
  const [preco, setPreco] = useState(precoInicial);

  const [categorias] = useState<string[]>([]);

  const handleAumentarPreco = () => {
    setPreco((atual) => atual + incremento);
  };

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


          <View style={styles.plusContainer}>
            <Pressable
              accessibilityLabel="Aumentar preço"
              onPress={handleAumentarPreco}
              style={styles.plusButton}
            >
              <Feather name="plus" size={18} color={Cores.branco} />
            </Pressable>
          </View>

          <Text style={styles.precoTexto}>
            preço: R$ <Text style={styles.precoValor}>{precoFormatado}</Text>
          </Text>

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
    width: 240,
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
  pill: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  pillText: {
    color: Cores.branco,
    fontSize: 14,
  },
  plusContainer: {
    alignItems: "center",
    marginVertical: 10,
  },
  plusButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Cores.branco,
    alignItems: "center",
    justifyContent: "center",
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