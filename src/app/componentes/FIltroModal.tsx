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
import { categoria } from "@/src/bancoDeDados/lojas";

type FiltroModalProps = {
  visible: boolean;
  onClose: () => void;
  onAplicar?: (params: { categorias: string[]; precoMaximo: number | null }) => void;
  categoriasDisponiveis?: categoria[];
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
  const [categoriasAbertas, setCategoriasAbertas] = useState<number[]>([]);

  // Inicialização segura das categorias selecionadas
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>(
    () => categoriasDisponiveis.map((c) => c.id.toString())
  );

  // Atualiza apenas quando o modal muda de invisível -> visível
  

  const categoriasPai = categoriasDisponiveis.filter(
    (categoria) => categoria.categoriaPaiId === null
  );

  const getSubcategorias = (categoriaPaiId: number) => {
    return categoriasDisponiveis.filter(
      (categoria) => categoria.categoriaPaiId === categoriaPaiId
    );
  };

  const toggleCategoriaAberta = (categoriaId: number) => {
    setCategoriasAbertas((atual) =>
      atual.includes(categoriaId)
        ? atual.filter((id) => id !== categoriaId)
        : [...atual, categoriaId]
    );
  };

  const toggleCategoriaPai = (categoriaPai: categoria) => {
    const subcategorias = getSubcategorias(categoriaPai.id);
    const ids = [
      categoriaPai.id.toString(),
      ...subcategorias.map((sub) => sub.id.toString()),
    ];

    const todasSelecionadas = ids.every((id) =>
      categoriasSelecionadas.includes(id)
    );

    setCategoriasSelecionadas((atual) => {
      if (todasSelecionadas) {
        return atual.filter((id) => !ids.includes(id));
      }
      return [...new Set([...atual, ...ids])];
    });
  };

  const toggleSubcategoria = (subcategoriaId: number) => {
    const id = subcategoriaId.toString();
    setCategoriasSelecionadas((atual) =>
      atual.includes(id)
        ? atual.filter((categoriaId) => categoriaId !== id)
        : [...atual, id]
    );
  };

  const getEstadoCategoriaPai = (categoriaPai: categoria) => {
    const subcategorias = getSubcategorias(categoriaPai.id);
    const ids = [
      categoriaPai.id.toString(),
      ...subcategorias.map((sub) => sub.id.toString()),
    ];

    const quantidadeSelecionada = ids.filter((id) =>
      categoriasSelecionadas.includes(id)
    ).length;

    const todasSelecionadas = quantidadeSelecionada === ids.length;
    const parcialmenteSelecionada =
      quantidadeSelecionada > 0 && !todasSelecionadas;

    return { todasSelecionadas, parcialmenteSelecionada };
  };

  const handleFiltrar = () => {
    onAplicar?.({
      categorias: categoriasSelecionadas,
      precoMaximo: filtrarPorPreco ? preco : null,
    });
    onClose();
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

          <ScrollView
            style={styles.listaCategorias}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
          >
            {categoriasPai.length === 0 && (
              <Text style={styles.semCategorias}>
                Nenhuma categoria encontrada.
              </Text>
            )}

            {categoriasPai.map((categoriaPai) => {
              const subcategorias = getSubcategorias(categoriaPai.id);
              const aberta = categoriasAbertas.includes(categoriaPai.id);
              const { todasSelecionadas, parcialmenteSelecionada } =
                getEstadoCategoriaPai(categoriaPai);

              return (
                <View key={categoriaPai.id} style={styles.categoriaContainer}>
                  <View style={styles.categoriaPai}>
                    <Pressable
                      style={[
                        styles.checkbox,
                        todasSelecionadas && styles.checkboxMarcada,
                      ]}
                      onPress={() => toggleCategoriaPai(categoriaPai)}
                    >
                      {todasSelecionadas && (
                        <Feather
                          name="check"
                          size={12}
                          color={Cores.Principal}
                        />
                      )}
                      {parcialmenteSelecionada && (
                        <Feather
                          name="minus"
                          size={12}
                          color={Cores.Principal}
                        />
                      )}
                    </Pressable>
                    <Pressable
                      style={styles.botaoExpandir}
                      onPress={() => toggleCategoriaAberta(categoriaPai.id)}
                    >
                      <Feather
                        name={aberta ? "chevron-down" : "chevron-right"}
                        size={18}
                        color={Cores.branco}
                      />
                    </Pressable>
                    
                    <Pressable
                      style={styles.nomeCategoria}
                      onPress={() => toggleCategoriaPai(categoriaPai)}
                    >
                      <Text style={styles.categoriaPaiTexto}>
                        {categoriaPai.nome}
                      </Text>
                    </Pressable>

                    
                  </View>

                  {aberta && (
                    <View style={styles.subcategorias}>
                      {subcategorias.length === 0 ? (
                        <Text style={styles.semSubcategorias}>
                          Nenhuma subcategoria.
                        </Text>
                      ) : (
                        subcategorias.map((subcategoria) => {
                          const marcada = categoriasSelecionadas.includes(
                            subcategoria.id.toString()
                          );

                          return (
                            <Pressable
                              key={subcategoria.id}
                              style={styles.subcategoriaRow}
                              onPress={() =>
                                toggleSubcategoria(subcategoria.id)
                              }
                            >
                              <View
                                style={[
                                  styles.checkbox,
                                  marcada && styles.checkboxMarcada,
                                ]}
                              >
                                {marcada && (
                                  <Feather
                                    name="check"
                                    size={12}
                                    color={Cores.Principal}
                                  />
                                )}
                              </View>
                              <Text style={styles.subcategoriaTexto}>
                                   {subcategoria.nome}
                              </Text>

                              
                            </Pressable>
                          );
                        })
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </ScrollView>

          {/* FILTRO DE PREÇO */}
          <Pressable
            style={styles.checkboxRow}
            onPress={() => setFiltrarPorPreco((atual) => !atual)}
          >
            <View
              style={[
                styles.checkbox,
                { marginLeft: 0, marginRight: 10 },
                filtrarPorPreco && styles.checkboxMarcada,
              ]}
            >
              {filtrarPorPreco && (
                <Feather name="check" size={12} color={Cores.Principal} />
              )}
            </View>

            <Text style={styles.checkboxLabel}>Filtrar por preço</Text>
          </Pressable>

          {/* SLIDER */}
          <View style={!filtrarPorPreco && styles.sliderDesabilitado}>
            <Text style={styles.precoTexto}>
              preço até: R${" "}
              <Text style={styles.precoValor}>{precoFormatado}</Text>
            </Text>

            <Slider
              style={styles.slider}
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
    justifyContent: "center", 
    padding: 20, 
    backgroundColor: "rgba(0, 0, 0, 0.5)" 
  },
  card: { 
    maxHeight: "90%", 
    padding: 20, 
    borderRadius: 16, 
    backgroundColor: Cores.Principal 
  },
  titulo: { 
    marginBottom: 16, 
    color: Cores.branco, 
    fontSize: 22, 
    fontWeight: "700" 
  },
  listaCategorias: { 
    marginBottom: 12 
  },
  semCategorias: { 
    paddingVertical: 16, 
    color: Cores.branco, 
    textAlign: "center" 
  },
  categoriaContainer: { 
    marginBottom: 8 
  },
  categoriaPai: { 
    flexDirection: "row", 
    alignItems: "center" 
  },
  botaoExpandir: { 
    padding: 6 
  },
  nomeCategoria: { 
    flex: 1, 
    paddingVertical: 10 
  },
  categoriaPaiTexto: { 
    color: Cores.branco, 
    fontSize: 16, 
    fontWeight: "bold",
     
  },
  checkbox: { 
    width: 20, 
    height: 20, 
    marginLeft: 8, 
    marginRight: 8,
    borderWidth: 1, 
    borderColor: Cores.branco, 
    alignItems: "center", 
    justifyContent: "center", 
    borderRadius: 5
  },
  checkboxMarcada: { 
    backgroundColor: Cores.branco 
  },
  subcategorias: { 
    paddingLeft: 33 
  },
  subcategoriaRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    paddingVertical: 8 
  },
  subcategoriaTexto: { 
    flex: 1, 
    color: Cores.branco 
  },
  semSubcategorias: { 
    paddingVertical: 8, 
    color: Cores.branco, 
    fontStyle: "italic" 
  },
  checkboxRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingVertical: 10 
  },
  checkboxLabel: { 
    color: Cores.branco 
  },
  sliderDesabilitado: { 
    opacity: 0.5 
  },
  precoTexto: { 
    color: Cores.branco 
  },
  precoValor: { 
    fontWeight: "700" 
  },
  slider: { 
    width: "100%", 
    height: 40 
  },
  rangeLabels: { 
    flexDirection: "row", 
    justifyContent: "space-between" 
  },
  rangeLabelText: { 
    color: Cores.branco, 
    fontSize: 12 
  },
  filtrarButton: { 
    marginTop: 16, 
    paddingVertical: 12, 
    borderRadius: 8, 
    alignItems: "center", 
    backgroundColor: Cores.Destaques 
  },
  filtrarButtonText: { 
    color: Cores.branco, 
    fontWeight: "700" },
});