
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { styles, estilosDetalhesClientes } from "../../globais/styles";
import Header from "../componentes/header";
import Footer from "../componentes/footer";
import { Cores } from "../../globais/cores";
import { formatCurrencyBRL, Props } from "../../globais/props";
import {
  getProdutosPorComercio,
  produto,
} from "../../bancoDeDados/produtos";
import { getComercioPorId } from "../../bancoDeDados/lojas";
import FiltroModal from "../componentes/FIltroModal";

export default function TelaProdutosComercio({
  onProfilePress,
  onHelpPress,
  onTabChange,
}: Props) {
  const { idComercio } =
    useLocalSearchParams<{ idComercio: string }>();

  const [nomeComercio, setNomeComercio] = useState("");
  const [todosProdutos, setTodosProdutos] = useState<produto[]>([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);

  const [precoMaximoFiltro, setPrecoMaximoFiltro] =
    useState<number | null>(null);

  const [categoriasFiltro, setCategoriasFiltro] =
    useState<string[] | null>(null);

  const [filtroVisivel, setFiltroVisivel] = useState(false);

  // Categorias existentes nos produtos desta loja
  const nomesCategorias = useMemo(() => {
    const categorias = todosProdutos
      .map((item) => item.categoria?.trim())
      .filter(
        (categoria): categoria is string =>
          Boolean(categoria)
      );

    return [...new Set(categorias)].sort((a, b) =>
      a.localeCompare(b, "pt-BR")
    );
  }, [todosProdutos]);

  // Carrega o comércio e seus produtos
  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      if (!idComercio) {
        setTodosProdutos([]);
        setNomeComercio("");
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);

        const [comercio, listaProdutos] = await Promise.all([
          getComercioPorId(idComercio),
          getProdutosPorComercio(idComercio),
        ]);

        if (!ativo) return;

        setNomeComercio(comercio?.name ?? "");
        setTodosProdutos(listaProdutos ?? []);
      } catch (err) {
        console.error("Erro ao carregar produtos:", err);

        if (ativo) {
          setTodosProdutos([]);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, [idComercio]);

  // Aplica busca, preço e categoria simultaneamente
  const produtosFiltrados = useMemo(() => {
    const termo = busca.toLowerCase().trim();

    return todosProdutos.filter((item) => {
      const descricao =
        item.descricao?.toLowerCase() ?? "";

      const categoria =
        item.categoria?.trim() ?? "";

      const categoriaNormalizada =
        categoria.toLocaleLowerCase("pt-BR");

      // Busca por descrição ou categoria
      const correspondeBusca =
        !termo ||
        descricao.includes(termo) ||
        categoriaNormalizada.includes(termo);

      // Preço máximo
      const preco = Number(item.preco);

      const correspondePreco =
        precoMaximoFiltro === null ||
        (
          Number.isFinite(preco) &&
          preco <= precoMaximoFiltro
        );

      // Categorias selecionadas
      const correspondeCategoria =
        !categoriasFiltro ||
        categoriasFiltro.length === 0 ||
        categoriasFiltro.some(
          (nome) =>
            nome.trim().toLocaleLowerCase("pt-BR") ===
            categoriaNormalizada
        );

      return (
        correspondeBusca &&
        correspondePreco &&
        correspondeCategoria
      );
    });
  }, [
    todosProdutos,
    busca,
    precoMaximoFiltro,
    categoriasFiltro,
  ]);

  // Recebe os filtros do modal
  const handleAplicarFiltro = ({
    categorias,
    precoMaximo,
  }: {
    categorias: string[] | null;
    precoMaximo: number | null;
  }) => {
    setCategoriasFiltro(categorias);
    setPrecoMaximoFiltro(precoMaximo);
    setFiltroVisivel(false);
  };

  if (carregando) {
    return (
      <View style={styles.containerLoadingProdutos}>
        <ActivityIndicator
          size="large"
          color={Cores.Principal}
        />
      </View>
    );
  }

  return (
    <View style={styles.containerProdutos}>
      <Header
        onProfilePress={onProfilePress}
        onFilterPress={() => setFiltroVisivel(true)}
        onHelpPress={onHelpPress}
        onSearch={setBusca}
        placeholder="Pesquisar produtos..."
      />

      <View style={styles.contentProdutos}>
        <View style={styles.topBarProdutos}>
          <Pressable
            onPress={() => router.back()}
            style={styles.botaoVoltarProdutos}
          >
            <Feather
              name="arrow-left"
              size={22}
              color={Cores.Principal}
            />
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.tituloHeaderProdutos}>
              Cardápio / Produtos
            </Text>

            {nomeComercio ? (
              <Text
                style={styles.subtituloHeaderProdutos}
                numberOfLines={1}
              >
                {nomeComercio}
              </Text>
            ) : null}
          </View>
        </View>

        <FlatList
          data={produtosFiltrados}
          keyExtractor={(item, index) =>
            item?.id != null
              ? String(item.id)
              : `produto-${index}`
          }
          contentContainerStyle={
            styles.listContentProdutos
          }
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainerProdutos}>
              <Feather
                name="search"
                size={48}
                color="#CCC"
              />

              <Text style={styles.emptyTextProdutos}>
                {busca ||
                categoriasFiltro?.length ||
                precoMaximoFiltro !== null
                  ? "Nenhum produto corresponde aos filtros selecionados."
                  : "Nenhum produto cadastrado para este estabelecimento."}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.cardProdutos}>
              <View style={styles.cardHeaderProdutos}>
                <View style={estilosDetalhesClientes.etiquetaLocal}>
                  <Text style={estilosDetalhesClientes.textoEtiqueta}>
                    {item.categoria
                    ? item.categoria.toUpperCase()
                    : "GERAL"}
                  </Text>
                </View>

                <Text style={styles.cardPrecoProdutos}>
                  {formatCurrencyBRL(item.preco)}
                </Text>
              </View>

              <View style={styles.cardBodyProdutos}>
                <View style={styles.iconeWrapperProdutos}>
                  <Feather
                    name="tag"
                    size={18}
                    color={Cores.Principal}
                  />
                </View>

                <Text style={styles.cardDescricaoProdutos}>
                  {item.descricao ||
                    "Sem descrição disponível."}
                </Text>
              </View>
            </View>
          )}
        />
      </View>

      <Footer
        activeTab="home"
        onTabChange={onTabChange}
        tipoUser="cliente"
      />

      <FiltroModal
        visible={filtroVisivel}
        onClose={() => setFiltroVisivel(false)}
        categoriasDisponiveis={nomesCategorias}
        onAplicar={handleAplicarFiltro}
      />
    </View>
  );
}
