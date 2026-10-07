import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import Slider from '@react-native-community/slider';
import { Feather } from "@expo/vector-icons";
import { Cores } from "../../globais/cores";

type FiltroModalProps = {
  visible: boolean;
  onClose: () => void;
  onAplicar?: (params: { categorias: string[]|null; precoMaximo: number|null }) => void;
  categoriasDisponiveis: string[];
  precoInicial?: number;
  precoMinimoRange?: number;
  precoMaximoRange?: number;
};

export default function FiltroModal({
  visible,
  onClose,
  onAplicar,
  categoriasDisponiveis,
  precoInicial = 100,
  precoMinimoRange = 0,
  precoMaximoRange = 300,
}: FiltroModalProps) {
  const [secaoAberta, setSecaoAberta] = useState<'categoria' | 'preco' | null>(null);

  const [usarFiltroCategoria, setUsarFiltroCategoria] = useState(false);
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>([]);

  const [usarFiltroPreco, setUsarFiltroPreco] = useState(false);
  const [preco, setPreco] = useState(precoInicial);

  const toggleSecao = (secao: 'categoria' | 'preco') => {
    setSecaoAberta((atual) => (atual === secao ? null : secao));
  };

  const toggleCategoria = (categoria: string) => {
    setCategoriasSelecionadas((atual) =>
      atual.includes(categoria)
        ? atual.filter((c) => c !== categoria)
        : [...atual, categoria]
    );
  };

  const handleFiltrar = () => {
    onAplicar?.({
      categorias: usarFiltroCategoria ? categoriasSelecionadas : null,
      precoMaximo: usarFiltroPreco ? preco : null,
    });
  };

  const handleLimpar = () => {
    setUsarFiltroCategoria(false);
    setCategoriasSelecionadas([]);
    setUsarFiltroPreco(false);
    setPreco(precoInicial);
    setSecaoAberta(null);
  };

  const precoFormatado = preco.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <View style={styles.headerRow}>
            <Text style={styles.titulo}>Filtrar</Text>
            <Pressable onPress={handleLimpar}>
              <Text style={styles.limparTexto}>Limpar</Text>
            </Pressable>
          </View>

          <ScrollView style={{ maxHeight: 400 }} showsVerticalScrollIndicator={false}>

            {/* Seção: Categoria */}
            <View style={styles.secaoContainer}>
              <Pressable style={styles.secaoHeader} onPress={() => toggleSecao('categoria')}>
                <View style={styles.secaoHeaderEsquerda}>
                  <Pressable
                    onPress={() => setUsarFiltroCategoria(!usarFiltroCategoria)}
                    style={[styles.checkbox, usarFiltroCategoria && styles.checkboxAtivo]}
                  >
                    {usarFiltroCategoria && <Feather name="check" size={14} color={Cores.Principal} />}
                  </Pressable>
                  <Text style={styles.secaoTitulo}>
                    Categoria
                    {usarFiltroCategoria && categoriasSelecionadas.length > 0
                      ? ` (${categoriasSelecionadas.length})`
                      : ''}
                  </Text>
                </View>
                <Feather
                  name={secaoAberta === 'categoria' ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={Cores.branco}
                />
              </Pressable>

              {secaoAberta === 'categoria' && (
                <View style={styles.secaoConteudo}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {categoriasDisponiveis.map((categoria) => {
                      const selecionada = categoriasSelecionadas.includes(categoria);
                      return (
                        <Pressable
                          key={categoria}
                          onPress={() => toggleCategoria(categoria)}
                          style={[styles.pill, selecionada && styles.pillAtiva]}
                        >
                          <Text style={[styles.pillTexto, selecionada && styles.pillTextoAtivo]}>
                            {categoria}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              )}
            </View>

            {/* Seção: Preço */}
            <View style={styles.secaoContainer}>
              <Pressable style={styles.secaoHeader} onPress={() => toggleSecao('preco')}>
                <View style={styles.secaoHeaderEsquerda}>
                  <Pressable
                    onPress={() => setUsarFiltroPreco(!usarFiltroPreco)}
                    style={[styles.checkbox, usarFiltroPreco && styles.checkboxAtivo]}
                  >
                    {usarFiltroPreco && <Feather name="check" size={14} color={Cores.Principal} />}
                  </Pressable>
                  <Text style={styles.secaoTitulo}>
                    Preço{usarFiltroPreco ? ` até R$ ${precoFormatado}` : ''}
                  </Text>
                </View>
                <Feather
                  name={secaoAberta === 'preco' ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={Cores.branco}
                />
              </Pressable>

              {secaoAberta === 'preco' && (
                <View style={styles.secaoConteudo}>
                  <Slider
                    minimumValue={precoMinimoRange}
                    maximumValue={precoMaximoRange}
                    step={5}
                    value={preco}
                    onValueChange={setPreco}
                    minimumTrackTintColor={Cores.branco}
                    maximumTrackTintColor="rgba(255,255,255,0.35)"
                    thumbTintColor={Cores.amarelo}
                  />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={styles.rangeLabelText}>R$ {precoMinimoRange}</Text>
                    <Text style={styles.rangeLabelText}>R$ {precoMaximoRange}</Text>
                  </View>
                </View>
              )}
            </View>

          </ScrollView>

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
    width: 280,
    backgroundColor: Cores.Principal,
    borderRadius: 16,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titulo: {
    color: Cores.branco,
    fontSize: 16,
    fontWeight: "700",
  },
  limparTexto: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
  secaoContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
  },
  secaoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  secaoHeaderEsquerda: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: Cores.branco,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxAtivo: {
    backgroundColor: Cores.branco,
  },
  secaoTitulo: {
    color: Cores.branco,
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
  secaoConteudo: {
    marginTop: 12,
    paddingLeft: 2,
  },
  pill: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  pillAtiva: {
    backgroundColor: Cores.branco,
    borderColor: Cores.branco,
  },
  pillTexto: {
    color: Cores.branco,
    fontSize: 12,
  },
  pillTextoAtivo: {
    color: Cores.Principal,
    fontWeight: '600',
  },
  rangeLabelText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    marginTop: 4,
  },
  filtrarButton: {
    backgroundColor: Cores.amarelo,
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 16,
  },
  filtrarButtonText: {
    color: Cores.branco,
    fontWeight: "700",
    fontSize: 13,
  },
});