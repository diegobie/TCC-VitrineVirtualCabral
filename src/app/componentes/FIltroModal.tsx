import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Slider from '@react-native-community/slider';
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Cores } from "../../globais/cores";

type FiltroModalProps = {
  visible: boolean;
  onClose: () => void;
  // null = filtro desligado
  onAplicar?: (params: { categorias: string[] | null; precoMaximo: number | null }) => void;
  categoriasDisponiveis: string[];
  precoMinimoRange?: number;
  precoMaximoRange?: number;
};

export default function FiltroModal({
  visible,
  onClose,
  onAplicar,
  categoriasDisponiveis,
  precoMinimoRange = 0,
  precoMaximoRange = 300,
}: FiltroModalProps) {
  const insets = useSafeAreaInsets();

  const [secaoAberta, setSecaoAberta] = useState<'categoria' | 'preco' | null>(null);
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState<string[]>([]);
  const [preco, setPreco] = useState(precoMaximoRange);

  // O que está de fato aplicado na tela. Ao reabrir, o modal volta a mostrar isso,
  // em vez de manter escolhas que a pessoa nunca confirmou.
  const aplicado = useRef<{ categorias: string[]; preco: number }>({
    categorias: [],
    preco: precoMaximoRange,
  });

  useEffect(() => {
    if (visible) {
      setCategoriasSelecionadas(aplicado.current.categorias);
      setPreco(aplicado.current.preco);
      setSecaoAberta(null);
    }
  }, [visible]);


  const limiteDePrecoAtivo = preco < precoMaximoRange;
  const filtrosAtivos = (categoriasSelecionadas.length > 0 ? 1 : 0) + (limiteDePrecoAtivo ? 1 : 0);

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
    aplicado.current = { categorias: categoriasSelecionadas, preco };
    onAplicar?.({
      categorias: categoriasSelecionadas.length > 0 ? categoriasSelecionadas : null,
      precoMaximo: limiteDePrecoAtivo ? preco : null,
    });
  };

  const handleLimpar = () => {
    setCategoriasSelecionadas([]);
    setPreco(precoMaximoRange);
  };

  const resumoCategoria =
    categoriasSelecionadas.length === 0
      ? 'Todas'
      : categoriasSelecionadas.length === 1
        ? categoriasSelecionadas[0]
        : `${categoriasSelecionadas.length} selecionadas`;

  const resumoPreco = limiteDePrecoAtivo ? `Até R$ ${Math.round(preco)}` : 'Sem limite';

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <Text style={styles.titulo}>Filtrar</Text>
            <Pressable onPress={handleLimpar} hitSlop={8} disabled={filtrosAtivos === 0}>
              <Text style={[styles.limparTexto, filtrosAtivos === 0 && styles.limparDesabilitado]}>
                Limpar
              </Text>
            </Pressable>
          </View>

          <ScrollView
            style={{ maxHeight: 420 }}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Categoria */}
            <Pressable style={styles.linha} onPress={() => toggleSecao('categoria')}>
              <Text style={styles.linhaTitulo}>Categoria</Text>
              <View style={styles.linhaDireita}>
                <Text
                  style={[
                    styles.linhaResumo,
                    categoriasSelecionadas.length > 0 && styles.linhaResumoAtivo,
                  ]}
                  numberOfLines={1}
                >
                  {resumoCategoria}
                </Text>
                <Feather
                  name={secaoAberta === 'categoria' ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color="#8A8A8A"
                />
              </View>
            </Pressable>

            {secaoAberta === 'categoria' && (
              <View style={styles.conteudo}>
                {categoriasDisponiveis.length === 0 ? (
                  <Text style={styles.vazioTexto}>Nenhuma categoria disponível.</Text>
                ) : (
                  <View style={styles.chips}>
                    {categoriasDisponiveis.map((categoria) => {
                      const selecionada = categoriasSelecionadas.includes(categoria);
                      return (
                        <Pressable
                          key={categoria}
                          onPress={() => toggleCategoria(categoria)}
                          style={[styles.chip, selecionada && styles.chipAtivo]}
                        >
                          {selecionada && <Feather name="check" size={13} color={Cores.branco} />}
                          <Text style={[styles.chipTexto, selecionada && styles.chipTextoAtivo]}>
                            {categoria}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                )}
              </View>
            )}

            <View style={styles.divisor} />

            {/* Preço */}
            <Pressable style={styles.linha} onPress={() => toggleSecao('preco')}>
              <Text style={styles.linhaTitulo}>Preço</Text>
              <View style={styles.linhaDireita}>
                <Text style={[styles.linhaResumo, limiteDePrecoAtivo && styles.linhaResumoAtivo]}>
                  {resumoPreco}
                </Text>
                <Feather
                  name={secaoAberta === 'preco' ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color="#8A8A8A"
                />
              </View>
            </Pressable>

            {secaoAberta === 'preco' && (
              <View style={styles.conteudo}>
                <Text style={styles.precoDestaque}>{resumoPreco}</Text>
                <Slider
                  style={styles.slider}
                  minimumValue={precoMinimoRange}
                  maximumValue={precoMaximoRange}
                  step={5}
                  value={preco}
                  onValueChange={setPreco}
                  minimumTrackTintColor={Cores.Principal}
                  maximumTrackTintColor="#E5E5E5"
                  thumbTintColor={Cores.Principal}
                />
                <View style={styles.rangeLabels}>
                  <Text style={styles.rangeLabelText}>R$ {precoMinimoRange}</Text>
                  <Text style={styles.rangeLabelText}>Sem limite</Text>
                </View>
              </View>
            )}
          </ScrollView>

          <Pressable style={styles.botaoAplicar} onPress={handleFiltrar}>
            <Text style={styles.botaoAplicarTexto}>
              {filtrosAtivos > 0 ? `Aplicar filtros (${filtrosAtivos})` : 'Mostrar tudo'}
            </Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#DDD',
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#241713',
  },
  limparTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: Cores.Destaques,
  },
  limparDesabilitado: {
    color: '#BBB',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  linhaTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#241713',
  },
  linhaDireita: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
    maxWidth: '60%',
  },
  linhaResumo: {
    fontSize: 14,
    color: '#8A8A8A',
    flexShrink: 1,
  },
  linhaResumoAtivo: {
    color: Cores.Destaques,
    fontWeight: '600',
  },
  divisor: {
    height: 1,
    backgroundColor: '#EEE',
  },
  conteudo: {
    paddingBottom: 16,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#fff',
  },
  chipAtivo: {
    backgroundColor: Cores.Principal,
    borderColor: Cores.Principal,
  },
  chipTexto: {
    fontSize: 13,
    color: '#444',
  },
  chipTextoAtivo: {
    color: Cores.branco,
    fontWeight: '600',
  },
  vazioTexto: {
    fontSize: 13,
    color: '#8A8A8A',
  },
  precoDestaque: {
    fontSize: 20,
    fontWeight: '700',
    color: '#241713',
    marginBottom: 4,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeLabelText: {
    fontSize: 12,
    color: '#8A8A8A',
  },
  botaoAplicar: {
    backgroundColor: Cores.Destaques,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  botaoAplicarTexto: {
    color: Cores.branco,
    fontWeight: '700',
    fontSize: 15,
  },
});