// src/app/comerciante/perfil.tsx
import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { AntDesign, Feather, MaterialIcons } from '@expo/vector-icons';

import { styles } from '../../globais/styles';
import { Cores } from '../../globais/cores';
import { Props, formatCurrencyBRL } from '../../globais/props';
import Footer from '../componentes/footer';
import { getComercios, comercio } from '../../bancoDeDados/lojas';
import { getComentarios, comentario } from '../../bancoDeDados/avaliacoes';
import { getAnuncios, anuncio } from '../../bancoDeDados/anuncios';
import { getProdutos, produto } from '../../bancoDeDados/produtos';

const DIA_MS = 86400000;

/* ---------- datas ---------- */

// "2026-07-25" -> Date local (new Date("AAAA-MM-DD") interpreta como UTC e erra o dia no Brasil)
function isoParaData(iso: string): Date {
  const [ano, mes, dia] = iso.slice(0, 10).split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

function hojeZerado(): Date {
  const h = new Date();
  h.setHours(0, 0, 0, 0);
  return h;
}

function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return `${dia}/${mes}/${ano}`;
}

/* ---------- cálculo dos insights ---------- */

type InsightsComercio = {
  comercio: comercio;
  totalAvaliacoes: number;
  notaMedia: number;
  distribuicao: number[]; // posição 0 = 1 estrela ... posição 4 = 5 estrelas
  gastoMedio: number | null;
  respostasGasto: number;
  ultimos30: number;
  anteriores30: number;
  anunciosAtivos: number;
  proximoAEncerrar: string | null;
  totalProdutos: number;
  produtosSemEstoque: number;
  ultimaAvaliacao: comentario | null;
};

function calcularInsights(
  comercios: comercio[],
  avaliacoes: comentario[],
  anuncios: anuncio[],
  produtos: produto[]
): InsightsComercio[] {
  const hoje = hojeZerado().getTime();
  const agora = Date.now();

  return comercios.map((c) => {
    const id = Number(c.id);

    const doComercio = avaliacoes.filter((a) => Number(a.comercioId) === id);
    const totalAvaliacoes = doComercio.length;
    const notaMedia = totalAvaliacoes
      ? doComercio.reduce((soma, a) => soma + Number(a.rating), 0) / totalAvaliacoes
      : 0;

    const distribuicao = [0, 0, 0, 0, 0];
    doComercio.forEach((a) => {
      const estrelas = Math.min(5, Math.max(1, Math.round(Number(a.rating))));
      distribuicao[estrelas - 1] += 1;
    });

    const gastos = doComercio.filter((a) => a.gasto != null).map((a) => Number(a.gasto));
    const gastoMedio = gastos.length
      ? gastos.reduce((soma, g) => soma + g, 0) / gastos.length
      : null;

    let ultimos30 = 0;
    let anteriores30 = 0;
    doComercio.forEach((a) => {
      const idade = agora - new Date(a.createdAt).getTime();
      if (idade <= 30 * DIA_MS) ultimos30 += 1;
      else if (idade <= 60 * DIA_MS) anteriores30 += 1;
    });

    const ativos = anuncios
      .filter((a) => Number(a.comercioId) === id && isoParaData(a.dataFim).getTime() >= hoje)
      .sort((a, b) => isoParaData(a.dataFim).getTime() - isoParaData(b.dataFim).getTime());

    const doProdutos = produtos.filter((p) => Number(p.estabelecimentoId) === id);

    const ultimaAvaliacao =
      [...doComercio].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )[0] ?? null;

    return {
      comercio: c,
      totalAvaliacoes,
      notaMedia,
      distribuicao,
      gastoMedio,
      respostasGasto: gastos.length,
      ultimos30,
      anteriores30,
      anunciosAtivos: ativos.length,
      proximoAEncerrar: ativos.length ? ativos[0].dataFim : null,
      totalProdutos: doProdutos.length,
      produtosSemEstoque: doProdutos.filter((p) => Number(p.estoque) <= 0).length,
      ultimaAvaliacao,
    };
  });
}

function descreverTendencia(
  atual: number,
  anterior: number
): { texto: string; icone: 'trending-up' | 'trending-down' | 'minus'; cor: string } {
  const unidade = (n: number) => (n === 1 ? 'avaliação' : 'avaliações');

  if (atual === 0 && anterior === 0) {
    return { texto: 'Nenhuma avaliação nos últimos 60 dias.', icone: 'minus', cor: '#8A8A8A' };
  }

  const diferenca = atual - anterior;
  const base = `${atual} ${unidade(atual)} nos últimos 30 dias`;

  if (diferenca > 0) {
    return {
      texto: `${base}, ${diferenca} a mais que nos 30 dias anteriores.`,
      icone: 'trending-up',
      cor: Cores.Principal,
    };
  }
  if (diferenca < 0) {
    return {
      texto: `${base}, ${Math.abs(diferenca)} a menos que nos 30 dias anteriores.`,
      icone: 'trending-down',
      cor: Cores.Destaques,
    };
  }
  return {
    texto: `${base}, o mesmo que nos 30 dias anteriores.`,
    icone: 'minus',
    cor: '#8A8A8A',
  };
}

function formatarNota(nota: number, total: number): string {
  return total > 0 ? nota.toFixed(1).replace('.', ',') : '—';
}

/* ---------- componentes ---------- */

function Tile({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <View style={estilos.tile}>
      <Text style={estilos.tileValor}>{valor}</Text>
      <Text style={estilos.tileRotulo}>{rotulo}</Text>
    </View>
  );
}

function BarraNota({
  estrelas,
  quantidade,
  total,
}: {
  estrelas: number;
  quantidade: number;
  total: number;
}) {
  const pct = total > 0 ? (quantidade / total) * 100 : 0;

  return (
    <View style={estilos.barraLinha}>
      <Text style={estilos.barraRotulo}>{estrelas}</Text>
      <AntDesign name="star" size={11} color={Cores.amarelo} />
      <View style={estilos.barraTrilho}>
        <View style={[estilos.barraPreenchida, { width: `${pct}%` }]} />
      </View>
      <Text style={estilos.barraQuantidade}>{quantidade}</Text>
    </View>
  );
}

function EstrelasFixas({ nota }: { nota: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <AntDesign
          key={i}
          name="star"
          size={13}
          color={i < Math.round(nota) ? Cores.amarelo : Cores.cinza}
        />
      ))}
    </View>
  );
}

function ComercioInsightsCard({ dados }: { dados: InsightsComercio }) {
  const c = dados.comercio;
  const tendencia = descreverTendencia(dados.ultimos30, dados.anteriores30);

  return (
    <View style={estilos.card}>
      <View style={estilos.cardTopo}>
        <Image source={c.image} style={estilos.cardImagem} resizeMode="cover" />
        <View style={{ flex: 1 }}>
          <Text style={estilos.cardNome} numberOfLines={2}>
            {c.name}
          </Text>
          {c.category ? <Text style={estilos.cardCategoria}>{c.category}</Text> : null}
        </View>
      </View>

      <View style={estilos.tilesLinha}>
        <Tile valor={formatarNota(dados.notaMedia, dados.totalAvaliacoes)} rotulo="Nota média" />
        <Tile valor={String(dados.totalAvaliacoes)} rotulo="Avaliações" />
        <Tile valor={String(dados.anunciosAtivos)} rotulo="Anúncios ativos" />
      </View>

      <Text style={estilos.secaoTitulo}>Avaliações por nota</Text>
      {[5, 4, 3, 2, 1].map((estrelas) => (
        <BarraNota
          key={estrelas}
          estrelas={estrelas}
          quantidade={dados.distribuicao[estrelas - 1]}
          total={dados.totalAvaliacoes}
        />
      ))}

      <View style={estilos.tendencia}>
        <Feather name={tendencia.icone} size={16} color={tendencia.cor} />
        <Text style={estilos.tendenciaTexto}>{tendencia.texto}</Text>
      </View>

      <View style={estilos.fatos}>
        <View style={estilos.fato}>
          <Text style={estilos.fatoRotulo}>Gasto médio por pessoa</Text>
          <Text style={estilos.fatoValor}>
            {dados.gastoMedio != null
              ? `${formatCurrencyBRL(dados.gastoMedio)} (${dados.respostasGasto} ${
                  dados.respostasGasto === 1 ? 'resposta' : 'respostas'
                })`
              : 'Ainda sem respostas'}
          </Text>
        </View>

        <View style={estilos.fato}>
          <Text style={estilos.fatoRotulo}>Produtos</Text>
          <Text style={estilos.fatoValor}>
            {dados.totalProdutos === 0
              ? 'Nenhum cadastrado'
              : `${dados.totalProdutos} cadastrados, ${dados.produtosSemEstoque} sem estoque`}
          </Text>
        </View>

        <View style={estilos.fato}>
          <Text style={estilos.fatoRotulo}>Próximo anúncio a encerrar</Text>
          <Text style={estilos.fatoValor}>
            {dados.proximoAEncerrar ? formatarData(dados.proximoAEncerrar) : 'Nenhum anúncio ativo'}
          </Text>
        </View>
      </View>

      {dados.ultimaAvaliacao ? (
        <View style={estilos.ultima}>
          <Text style={estilos.secaoTitulo}>Última avaliação</Text>
          <View style={estilos.ultimaTopo}>
            <EstrelasFixas nota={dados.ultimaAvaliacao.rating} />
            <Text style={estilos.ultimaData}>
              {new Date(dados.ultimaAvaliacao.createdAt).toLocaleDateString('pt-BR')}
            </Text>
          </View>
          {dados.ultimaAvaliacao.texto ? (
            <Text style={estilos.ultimaTexto} numberOfLines={3}>
              {dados.ultimaAvaliacao.texto}
            </Text>
          ) : null}
        </View>
      ) : null}

      <View style={estilos.acoes}>
        <Pressable
          style={[estilos.acao, estilos.acaoPrimaria]}
          onPress={() =>
            router.push({ pathname: '/comerciante/alterar', params: { id: String(c.id) } })
          }
        >
          <Feather name="edit-2" size={15} color={Cores.branco} />
          <Text style={estilos.acaoPrimariaTexto}>Editar dados</Text>
        </Pressable>

        <Pressable
          style={[estilos.acao, estilos.acaoSecundaria]}
          onPress={() =>
            router.push({ pathname: '/cliente/detalhes', params: { id: String(c.id) } })
          }
        >
          <Feather name="eye" size={15} color={Cores.Principal} />
          <Text style={estilos.acaoSecundariaTexto}>Ver como cliente</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ---------- tela ---------- */

export default function ComerciantePerfilScreen({ onHelpPress, onTabChange }: Props) {
  const [insights, setInsights] = useState<InsightsComercio[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    try {
      setErro(null);
      const [comercios, avaliacoes, anuncios, produtos] = await Promise.all([
        getComercios(),
        getComentarios(),
        getAnuncios(),
        getProdutos(),
      ]);

      // Sem login ainda: mostra TODOS os comércios. Quando o login funcionar,
      // filtre `comercios` aqui pelos que pertencem ao usuário.
      setInsights(calcularInsights(comercios, avaliacoes, anuncios, produtos));
    } catch (err) {
      console.error('Erro ao carregar insights:', err);
      setErro('Não foi possível carregar os dados. Puxe a lista para baixo para tentar de novo.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [carregar])
  );

  const resumo = useMemo(() => {
    const totalAvaliacoes = insights.reduce((soma, i) => soma + i.totalAvaliacoes, 0);
    const somaNotas = insights.reduce((soma, i) => soma + i.notaMedia * i.totalAvaliacoes, 0);
    return {
      comercios: insights.length,
      avaliacoes: totalAvaliacoes,
      notaMedia: totalAvaliacoes > 0 ? somaNotas / totalAvaliacoes : 0,
    };
  }, [insights]);

  return (
    <SafeAreaView style={styles.safeAreaComerciante}>
      <StatusBar barStyle="light-content" backgroundColor={Cores.Principal} />

      <View style={styles.headerComerciante}>
        <View style={styles.tituloPillComerciante}>
          <Text style={styles.tituloPillTextComerciante}>Perfil</Text>
        </View>

        <Pressable
          accessibilityLabel="Ajuda"
          onPress={onHelpPress}
          style={styles.circleButtonComerciante}
        >
          <MaterialIcons name="question-mark" size={20} color={Cores.Principal} />
        </Pressable>
      </View>

      {carregando ? (
        <View style={estilos.centro}>
          <ActivityIndicator size="large" color={Cores.Principal} />
        </View>
      ) : (
        <FlatList
          style={estilos.lista}
          contentContainerStyle={estilos.listaConteudo}
          data={insights}
          keyExtractor={(item) => String(item.comercio.id)}
          renderItem={({ item }) => <ComercioInsightsCard dados={item} />}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => {
                setAtualizando(true);
                carregar();
              }}
              tintColor={Cores.Principal}
              colors={[Cores.Principal]}
            />
          }
          ListHeaderComponent={
            insights.length > 0 ? (
              <View>
                <View style={estilos.tilesLinha}>
                  <Tile valor={String(resumo.comercios)} rotulo="Comércios" />
                  <Tile valor={String(resumo.avaliacoes)} rotulo="Avaliações" />
                  <Tile
                    valor={formatarNota(resumo.notaMedia, resumo.avaliacoes)}
                    rotulo="Nota média geral"
                  />
                </View>
                <Text style={estilos.tituloLista}>Seus comércios</Text>
              </View>
            ) : null
          }
          ListEmptyComponent={
            <View style={estilos.vazio}>
              <Text style={estilos.vazioTexto}>
                {erro ?? 'Nenhum comércio cadastrado. Cadastre o primeiro na tela inicial.'}
              </Text>
            </View>
          }
        />
      )}

      <Footer onTabChange={onTabChange} activeTab="perfil" tipoUser="comerciante" />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lista: {
    flex: 1,
  },
  listaConteudo: {
    padding: 16,
    paddingBottom: 24,
    gap: 14,
  },
  tituloLista: {
    fontSize: 16,
    fontWeight: '700',
    color: '#241713',
    marginTop: 18,
    marginBottom: 2,
  },
  tilesLinha: {
    flexDirection: 'row',
    gap: 8,
  },
  tile: {
    flex: 1,
    backgroundColor: '#F7F5F0',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  tileValor: {
    fontSize: 20,
    fontWeight: '700',
    color: '#241713',
  },
  tileRotulo: {
    fontSize: 11,
    color: '#8A8A8A',
    marginTop: 2,
    textAlign: 'center',
  },
  card: {
    backgroundColor: Cores.branco,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EEE',
    padding: 14,
    gap: 12,
  },
  cardTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardImagem: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#F0F0F0',
  },
  cardNome: {
    fontSize: 16,
    fontWeight: '700',
    color: '#241713',
  },
  cardCategoria: {
    fontSize: 12,
    color: '#8A8A8A',
    marginTop: 2,
  },
  secaoTitulo: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
  },
  barraLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -4,
  },
  barraRotulo: {
    width: 10,
    fontSize: 12,
    color: '#555',
    textAlign: 'right',
  },
  barraTrilho: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EEE',
    overflow: 'hidden',
  },
  barraPreenchida: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Cores.amarelo,
  },
  barraQuantidade: {
    width: 24,
    fontSize: 12,
    color: '#555',
    textAlign: 'right',
  },
  tendencia: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F7F5F0',
    borderRadius: 10,
    padding: 10,
  },
  tendenciaTexto: {
    flex: 1,
    fontSize: 12,
    color: '#444',
    lineHeight: 17,
  },
  fatos: {
    gap: 10,
  },
  fato: {
    gap: 2,
  },
  fatoRotulo: {
    fontSize: 12,
    color: '#8A8A8A',
  },
  fatoValor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#241713',
  },
  ultima: {
    gap: 6,
  },
  ultimaTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ultimaData: {
    fontSize: 11,
    color: 'gray',
  },
  ultimaTexto: {
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
  },
  acoes: {
    flexDirection: 'row',
    gap: 10,
  },
  acao: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    paddingVertical: 11,
  },
  acaoPrimaria: {
    backgroundColor: Cores.Principal,
  },
  acaoPrimariaTexto: {
    color: Cores.branco,
    fontWeight: '700',
    fontSize: 13,
  },
  acaoSecundaria: {
    borderWidth: 1,
    borderColor: Cores.Principal,
  },
  acaoSecundariaTexto: {
    color: Cores.Principal,
    fontWeight: '700',
    fontSize: 13,
  },
  vazio: {
    padding: 24,
    alignItems: 'center',
  },
  vazioTexto: {
    color: 'gray',
    textAlign: 'center',
    lineHeight: 20,
  },
});
