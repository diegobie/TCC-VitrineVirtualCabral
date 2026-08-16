import {
  View,
  Text,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import React, { useEffect, useState } from "react";
import Slider from '@react-native-community/slider';
import { Cores } from "../globais/cores";
import { Feather } from "@expo/vector-icons";

type FiltroModalProps = {
  visible: boolean;
  onClose: () => void;
  onAplicar?: (params: { categorias: string[]; precoMaximo: number | null }) => void;
  categoriasDisponiveis?: string[];
  precoInicial?: number;
  precoMinimoRange?: number;
  precoMaximoRange?: number;
};


export default function FiltroModal({
  visible,
  onClose,
  onAplicar,
  categoriasDisponiveis = [],
  precoInicial = 100,
  precoMinimoRange = 0,
  precoMaximoRange = 300,
}: FiltroModalProps) {
  const [preco, setPreco] = useState(precoInicial);
  const [filtrarPorPreco, setFiltrarPorPreco] = useState(false);
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>([]);

  // Sempre que a lista de categorias disponíveis mudar (ex: dados chegaram do banco),
  // começa com todas marcadas.
  useEffect(() => {
    setCategoriasSelecionadas(categoriasDisponiveis);
  }, [categoriasDisponiveis]);

  const toggleCategoria = (categoria: string) => {
    setCategoriasSelecionadas((atual) =>
      atual.includes(categoria)
        ? atual.filter((c) => c !== categoria)
        : [...atual, categoria]
    );
  };

  const handleFiltrar = () => {
    onAplicar?.({
      categorias: categoriasSelecionadas,
      precoMaximo: filtrarPorPreco ? preco : null,
    });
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

          <ScrollView style={styles.listaCategorias}>
            {categoriasDisponiveis.length === 0 && (
              <Text style={styles.semCategorias}>Nenhuma categoria encontrada.</Text>
            )}
            {categoriasDisponiveis.map((categoria) => {
              const marcada = categoriasSelecionadas.includes(categoria);
              return (
                <Pressable
                  key={categoria}
                  style={styles.checkboxRow}
                  onPress={() => toggleCategoria(categoria)}
                >
                  <View style={[styles.checkbox, marcada && styles.checkboxMarcada]}>
                    {marcada && <Feather name="check" size={12} color={Cores.laranjaPrincipal} />}
                  </View>
                  <Text style={styles.checkboxLabel}>{categoria}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Pressable
            style={styles.checkboxRow}
            onPress={() => setFiltrarPorPreco((atual) => !atual)}
          >
            <View style={[styles.checkbox, filtrarPorPreco && styles.checkboxMarcada]}>
              {filtrarPorPreco && <Feather name="check" size={12} color={Cores.laranjaPrincipal} />}
            </View>
            <Text style={styles.checkboxLabel}>Filtrar por preço</Text>
          </Pressable>

          <View style={!filtrarPorPreco && styles.sliderDesabilitado}>
            <Text style={styles.precoTexto}>
              preço até: R$ <Text style={styles.precoValor}>{precoFormatado}</Text>
            </Text>

            <Slider style={styles.slider}
              disabled={!filtrarPorPreco}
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
    maxHeight: "80%",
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
  listaCategorias: {
    maxHeight: 140,
    marginBottom: 8,
  },
  semCategorias: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    textAlign: "center",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Cores.branco,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkboxMarcada: {
    backgroundColor: Cores.branco,
  },
  checkboxLabel: {
    color: Cores.branco,
    fontSize: 14,
  },
  sliderDesabilitado: {
    opacity: 0.4,
  },
  precoTexto: {
    color: Cores.branco,
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 4,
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