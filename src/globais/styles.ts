import { StyleSheet, Platform, Dimensions } from 'react-native';
import { Cores } from './cores';
const LARGURA_TELA = Dimensions.get('window').width;
export const estilosDetalhesClientes = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#FAF8F5',
    },

    conteudo: {
        paddingBottom: 25,
    },

    topo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 18,
        paddingVertical: 13,
    },

    botaoVoltar: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F0E9E2',
        alignItems: 'center',
        justifyContent: 'center',
    },

    topoTitulo: {
        fontSize: 16,
        fontWeight: '700',
        color: Cores.texto,
    },

    espacadorTopo: {
        width: 42,
    },

    fotosContainer: {
        width: '100%',
        height: 245,
        backgroundColor: '#EEE7E0',
        position: 'relative',
        overflow: 'hidden',
    },

    fotoPrincipal: {
        width: LARGURA_TELA,
        height: 245,
    },

    semFoto: {
        height: 245,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
    },

    textoSemFoto: {
        color: '#89817A',
        fontSize: 13,
    },

    indicadoresFotos: {
        position: 'absolute',
        bottom: 14,
        alignSelf: 'center',
        flexDirection: 'row',
        gap: 6,
        alignItems: 'center',
    },

    indicador: {
        width: 7,
        height: 7,
        borderRadius: 5,
        backgroundColor: 'rgba(255,255,255,0.65)',
    },

    indicadorAtivo: {
        width: 20,
        backgroundColor: '#FFFFFF',
    },

    contadorFotos: {
        position: 'absolute',
        right: 14,
        bottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: 'rgba(30,30,30,0.6)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
    },

    textoContadorFotos: {
        fontSize: 11,
        color: '#FFFFFF',
        fontWeight: '600',
    },

    cardPrincipal: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 19,
        marginHorizontal: 16,
        marginTop: -1,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    nomeERating: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 10,
    },

    nomeContainer: {
        flex: 1,
        paddingRight: 5,
    },

    nomeComercio: {
        fontSize: 23,
        lineHeight: 29,
        fontWeight: '800',
        color: Cores.texto,
        marginBottom: 10,
    },

    etiquetaLocal: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 5,
        backgroundColor: '#F3EDE6',
        borderRadius: 20,
        paddingHorizontal: 9,
        paddingVertical: 5,
    },

    textoEtiqueta: {
        fontSize: 11,
        fontWeight: '600',
        color: Cores.Destaques,
    },

    notaContainer: {
        alignItems: 'flex-end',
        paddingTop: 3,
    },

    notaLinha: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },

    notaValor: {
        fontSize: 21,
        fontWeight: '800',
        color: Cores.texto,
    },

    quantidadeNotas: {
        fontSize: 11,
        color: '#89817A',
        marginTop: 5,
        textAlign: 'right',
    },

    divisor: {
        height: 1,
        backgroundColor: '#F0EBE5',
        marginVertical: 18,
    },

    enderecoLinha: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 11,
    },

    iconeEndereco: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#F3EDE6',
        alignItems: 'center',
        justifyContent: 'center',
    },

    enderecoTextoContainer: {
        flex: 1,
    },

    rotuloEndereco: {
        fontSize: 10,
        letterSpacing: 0.8,
        fontWeight: '800',
        color: '#89817A',
        marginBottom: 4,
    },

    textoEndereco: {
        flex: 1,
        fontSize: 13,
        lineHeight: 19,
        color: Cores.Destaques,
        fontWeight: '600',
    },

    botaoAvaliar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 11,
        backgroundColor: Cores.Destaques,
        marginHorizontal: 16,
        marginTop: 15,
        borderRadius: 15,
        minHeight: 54,
        paddingHorizontal: 18,
    },

    textoBotaoAvaliar: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
        textAlign: 'center',
    },

    cardGasto: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 15,
        marginHorizontal: 16,
        marginTop: 13,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    iconeGasto: {
        width: 45,
        height: 45,
        borderRadius: 14,
        backgroundColor: '#F3EDE6',
        alignItems: 'center',
        justifyContent: 'center',
    },

    gastoTextoContainer: {
        flex: 1,
    },

    gastoTitulo: {
        fontSize: 13,
        fontWeight: '700',
        color: Cores.texto,
        marginBottom: 4,
    },

    gastoDescricao: {
        fontSize: 11,
        lineHeight: 16,
        color: '#89817A',
    },

    gastoValor: {
        fontSize: 16,
        fontWeight: '800',
        color: Cores.Principal,
    },

    secao: {
        marginTop: 28,
    },

    cabecalhoSecao: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
        paddingHorizontal: 19,
        marginBottom: 15,
    },

    tituloSecao: {
        fontSize: 19,
        fontWeight: '800',
        color: Cores.texto,
        marginBottom: 5,
    },

    subtituloSecao: {
        fontSize: 12,
        lineHeight: 18,
        color: '#89817A',
    },

    botaoVerTodos: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },

    textoVerTodos: {
        fontSize: 12,
        fontWeight: '700',
        color: Cores.Principal,
    },

    listaProdutos: {
        paddingHorizontal: 16,
        gap: 12,
        paddingBottom: 3,
    },

    produtoCard: {
        width: 205,
        minHeight: 184,
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 15,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    produtoIcone: {
        width: 39,
        height: 39,
        borderRadius: 12,
        backgroundColor: '#F3EDE6',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },

    produtoCategoria: {
        fontSize: 11,
        color: Cores.Principal,
        fontWeight: '700',
        marginBottom: 7,
    },

    produtoDescricao: {
        fontSize: 13,
        lineHeight: 19,
        color: Cores.texto,
        flex: 1,
        marginBottom: 12,
    },

    produtoLinhaPreco: {
        borderTopWidth: 1,
        borderTopColor: '#F0EBE5',
        paddingTop: 11,
    },

    produtoPreco: {
        fontSize: 17,
        fontWeight: '800',
        color: Cores.Destaques,
    },

    cardVerMais: {
        width: 140,
        minHeight: 184,
        backgroundColor: '#F3EDE6',
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 15,
        gap: 12,
    },

    textoCardVerMais: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '700',
        textAlign: 'center',
        color: Cores.Principal,
    },

    estadoVazio: {
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 16,
        paddingHorizontal: 22,
        paddingVertical: 28,
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    textoEstadoVazio: {
        fontSize: 12,
        lineHeight: 19,
        color: '#89817A',
        textAlign: 'center',
        marginTop: 9,
    },

    resumoAvaliacoes: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    resumoNota: {
        fontSize: 14,
        fontWeight: '800',
        color: Cores.texto,
    },

    listaComentarios: {
        paddingHorizontal: 16,
        gap: 11,
    },

    cardComentario: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 16,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    topoComentario: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 13,
        gap: 10,
    },

    avatarComentario: {
        width: 39,
        height: 39,
        borderRadius: 20,
        backgroundColor: '#F3EDE6',
        alignItems: 'center',
        justifyContent: 'center',
    },

    infoComentario: {
        flex: 1,
        gap: 5,
    },

    nomeAutor: {
        fontSize: 13,
        fontWeight: '700',
        color: Cores.texto,
    },

    estrelas: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
    },

    dataComentario: {
        fontSize: 10,
        color: '#89817A',
    },

    textoComentario: {
        fontSize: 13,
        lineHeight: 21,
        color: '#57514B',
    },

    botaoComentarios: {
        minHeight: 45,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    textoBotaoComentarios: {
        fontSize: 13,
        fontWeight: '700',
        color: Cores.Destaques,
    },

    iconeSemComentario: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: '#F3EDE6',
        alignItems: 'center',
        justifyContent: 'center',
    },

    semComentarioTitulo: {
        fontSize: 14,
        fontWeight: '700',
        color: Cores.texto,
        textAlign: 'center',
        marginTop: 12,
    },

    carregando: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 13,
    },

    textoCarregando: {
        fontSize: 13,
        color: '#89817A',
    },

    rodape: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 7,
        marginTop: 30,
        paddingBottom: 8,
    },

    textoRodape: {
        fontSize: 11,
        color: '#89817A',
    },
});

export const estilosHome = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },

  lista: {
    flex: 1,
  },

  conteudoLista: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },

  cabecalhoLista: {
    marginBottom: 12,
  },

  tituloSecao: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2D2521',
  },

  subtitulo: {
    fontSize: 13,
    color: '#817872',
    lineHeight: 19,
    marginTop: 4,
  },

  resumo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFE8E1',
    borderRadius: 13,
    paddingVertical: 13,
    paddingHorizontal: 12,
    marginTop: 17,
    marginBottom: 20,
  },

  resumoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  resumoIcone: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FAF8F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  resumoTexto: {
    flex: 1,
  },

  resumoNumero: {
    color: '#2D2521',
    fontSize: 16,
    fontWeight: '800',
  },

  resumoLegenda: {
    color: '#817872',
    fontSize: 11,
    marginTop: 2,
  },

  divisorResumo: {
    width: 1,
    height: 35,
    backgroundColor: '#DCD2C8',
    marginHorizontal: 10,
  },

  tituloListaLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  tituloLista: {
    color: '#2D2521',
    fontSize: 15,
    fontWeight: '700',
  },

  contagemLista: {
    overflow: 'hidden',
    color: Cores.Principal,
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: '#EFE8E1',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 7,
  },

  limparFiltros: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: 10,
    paddingVertical: 5,
  },

  limparFiltrosTexto: {
    color: Cores.Principal,
    fontSize: 12,
    fontWeight: '600',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.branco,
    borderRadius: 13,
    padding: 10,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#EEE8E2',
  },

  cardPressionado: {
    opacity: 0.8,
  },

  imagemContainer: {
    width: 96,
    height: 100,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#EFEAE4',
  },

  imagemCard: {
    width: '100%',
    height: '100%',
  },

  corpoCard: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },

  nomeCard: {
    color: '#2D2521',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },

  categoriaLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },

  categoriaTexto: {
    flex: 1,
    color: '#817872',
    fontSize: 11,
  },

  avaliacaoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 8,
  },

  estrelasLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },

  estrelaPreenchida: {
    // Mantém o ícone simples e consistente com o restante da tela.
  },

  notaTexto: {
    color: '#514741',
    fontSize: 11,
    fontWeight: '700',
  },

  quantidadeAvaliacoes: {
    color: '#99918B',
    fontSize: 11,
  },

  rodapeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  avaliacoesLegenda: {
    color: '#817872',
    fontSize: 10,
  },

  iconeAbrir: {
    width: 25,
    height: 25,
    borderRadius: 8,
    backgroundColor: '#EFE8E1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  textoCarregando: {
    color: '#817872',
    fontSize: 13,
  },

  vazio: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 38,
  },

  vazioIcone: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#EFE8E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  vazioTitulo: {
    color: '#2D2521',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },

  vazioTexto: {
    color: '#817872',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 7,
  },

  botaoLimpar: {
    marginTop: 15,
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: Cores.Principal,
  },

  botaoLimparTexto: {
    color: Cores.branco,
    fontSize: 12,
    fontWeight: '700',
  },
});

export const estilosAnunciosCliente = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },

  lista: {
    flex: 1,
  },

  conteudoLista: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },

  cabecalhoLista: {
    marginBottom: 14,
  },

  tituloSecao: {
    fontSize: 21,
    fontWeight: '700',
    color: '#2D2521',
  },

  subtitulo: {
    fontSize: 13,
    color: '#817872',
    lineHeight: 19,
    marginTop: 4,
  },

  resumo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFE8E1',
    borderRadius: 12,
    padding: 12,
    marginTop: 17,
    marginBottom: 5,
  },

  resumoIcone: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FAF8F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  resumoTexto: {
    flex: 1,
    marginLeft: 11,
  },

  resumoTitulo: {
    color: '#2D2521',
    fontSize: 13,
    fontWeight: '700',
  },

  resumoSubtitulo: {
    color: '#817872',
    fontSize: 11,
    marginTop: 3,
  },

  limparFiltros: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: 10,
    paddingVertical: 5,
  },

  limparFiltrosTexto: {
    color: Cores.Principal,
    fontSize: 12,
    fontWeight: '600',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.branco,
    borderRadius: 12,
    padding: 10,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#EEE8E2',
  },

  cardPressionado: {
    opacity: 0.8,
  },

  imagemCard: {
    width: 84,
    height: 94,
    borderRadius: 9,
    backgroundColor: '#EFEAE4',
  },

  corpoCard: {
    flex: 1,
    marginLeft: 11,
    justifyContent: 'center',
  },

  tituloCard: {
    color: '#2D2521',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 19,
  },

  linhaComercio: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },

  nomeComercio: {
    flex: 1,
    color: '#817872',
    fontSize: 11,
  },

  linhaPreco: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 7,
  },

  precoPromo: {
    color: Cores.Destaques,
    fontSize: 15,
    fontWeight: '800',
  },

  precoAntigo: {
    color: '#99918B',
    fontSize: 11,
    textDecorationLine: 'line-through',
  },

  prazoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    marginTop: 8,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#EFEAE4',
  },

  prazoContainerUrgente: {
    backgroundColor: '#FFF0E8',
  },

  prazoTexto: {
    color: Cores.Principal,
    fontSize: 10,
    fontWeight: '600',
  },

  prazoTextoUrgente: {
    color: Cores.Destaques,
  },

  seta: {
    marginLeft: 4,
    alignSelf: 'center',
  },

  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  textoCarregando: {
    color: '#817872',
    fontSize: 13,
  },

  vazio: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 38,
  },

  vazioIcone: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#EFE8E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  vazioTitulo: {
    color: '#2D2521',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },

  vazioTexto: {
    color: '#817872',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 7,
  },

  botaoLimpar: {
    marginTop: 15,
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: Cores.Principal,
  },

  botaoLimparTexto: {
    color: Cores.branco,
    fontSize: 12,
    fontWeight: '700',
  },
});

export const estilosPerfil = StyleSheet.create({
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
    backgroundColor: Cores.Destaques,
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

export const estilosAnunciosComerciante = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FAF8F5',
  },

  lista: {
    flex: 1,
  },

  listaConteudo: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },

  cabecalhoLista: {
    marginBottom: 6,
  },

  introducao: {
    marginBottom: 16,
  },

  tituloSecao: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D2521',
  },

  subtitulo: {
    fontSize: 13,
    color: '#817872',
    marginTop: 4,
    lineHeight: 19,
  },

  botaoNovo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Cores.Destaques,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 20,
  },

  botaoPressionado: {
    opacity: 0.8,
  },

  botaoNovoTexto: {
    color: Cores.branco,
    fontSize: 14,
    fontWeight: '700',
  },

  contagem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  contagemTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: '#514741',
  },

  contagemNumero: {
    minWidth: 28,
    height: 26,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#EFE8E1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  contagemNumeroTexto: {
    fontSize: 12,
    fontWeight: '700',
    color: Cores.Destaques,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.branco,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EEE8E2',
  },

  cardPressionado: {
    opacity: 0.8,
  },

  cardImagem: {
    width: 82,
    height: 90,
    borderRadius: 9,
    backgroundColor: '#F0ECE8',
  },

  cardCorpo: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 11,
  },

  cardTitulo: {
    color: '#2D2521',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 19,
  },

  comercioLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },

  cardComercio: {
    flex: 1,
    color: '#817872',
    fontSize: 11,
  },

  precoLinha: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 7,
  },

  precoPromo: {
    color: Cores.Destaques,
    fontSize: 15,
    fontWeight: '700',
  },

  precoAntigo: {
    color: '#99918B',
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  seta: {
    marginLeft: 4,
    alignSelf: 'center',
  },
  prazoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 7,
    borderRadius: 6,
    backgroundColor: '#F1EEE9',
  },

  prazoContainerUrgente: {
    backgroundColor: '#FFF0E8',
  },

  prazoContainerAgendado: {
    backgroundColor: '#EDEFF5',
  },

  prazo: {
    color: '#655C55',
    fontSize: 10,
    fontWeight: '500',
  },

  prazoUrgente: {
    color: Cores.Destaques,
    fontWeight: '700',
  },

  prazoAgendado: {
    color: Cores.Principal,
    fontWeight: '600',
  },

  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  textoCarregando: {
    fontSize: 13,
    color: '#817872',
  },

  vazio: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 42,
  },

  iconeVazio: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EFE8E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  vazioTitulo: {
    color: '#2D2521',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },

  vazioTexto: {
    color: '#817872',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 7,
  },

  botaoTentar: {
    marginTop: 16,
    backgroundColor: Cores.Principal,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  botaoTentarTexto: {
    color: Cores.branco,
    fontSize: 13,
    fontWeight: '600',
  },
});
export const estilosHomeComerciante = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F7F6F3',
  },

  lista: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },

  saudacao: {
    fontSize: 20,
    fontWeight: '800',
    color: '#302721',
  },

  subtitulo: {
    fontSize: 13,
    lineHeight: 19,
    color: '#817871',
    marginTop: 6,
    marginBottom: 18,
  },

  botaoAdicionar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9E2DC',
    borderRadius: 15,
    padding: 13,
    marginBottom: 25,
  },

  iconeAdicionar: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#F2EAE4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  adicionarTextoContainer: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  adicionarTitulo: {
    fontSize: 14,
    fontWeight: '800',
    color: '#302721',
  },

  adicionarSubtitulo: {
    fontSize: 11,
    color: '#817871',
    marginTop: 4,
  },

  tituloLista: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  tituloSecao: {
    fontSize: 17,
    fontWeight: '800',
    color: '#302721',
  },

  contador: {
    minWidth: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#F0E8E2',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  contadorTexto: {
    color: Cores.Destaques,
    fontSize: 13,
    fontWeight: '800',
  },

  linha: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  card: {
    flex: 1,
    maxWidth: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE7E1',
  },

  cardPressionado: {
    opacity: 0.8,
  },

  imagem: {
    width: '100%',
    height: 115,
    backgroundColor: '#EAE5DF',
  },

  cardConteudo: {
    paddingHorizontal: 11,
    paddingTop: 11,
    paddingBottom: 12,
  },

  nomeComercio: {
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
    color: '#302721',
    minHeight: 36,
  },

  verDetalhes: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },

  verDetalhesTexto: {
    color: Cores.Destaques,
    fontSize: 11,
    fontWeight: '700',
  },

  estadoCentral: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  estadoTexto: {
    fontSize: 13,
    color: '#817871',
    marginTop: 12,
  },

  estadoTitulo: {
    fontSize: 14,
    color: '#655B54',
    textAlign: 'center',
    marginTop: 12,
  },

  botaoTentarNovamente: {
    backgroundColor: Cores.Principal,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 16,
  },

  botaoTentarTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  vazio: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderWidth: 1,
    borderColor: '#ECE7E1',
  },

  vazioTitulo: {
    fontSize: 15,
    fontWeight: '800',
    color: '#302721',
    textAlign: 'center',
    marginTop: 12,
  },

  vazioTexto: {
    fontSize: 12,
    lineHeight: 18,
    color: '#817871',
    textAlign: 'center',
    marginTop: 7,
  },
})
export const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F7F6F3',
  },

  telaCarregando: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },

  textoCarregando: {
    marginTop: 12,
    color: '#77716C',
    fontSize: 14,
  },

  listaConteudo: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },

  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  botaoVoltar: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE6E1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cabecalhoTexto: {
    flex: 1,
    marginLeft: 12,
  },

  cabecalhoTitulo: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2E2622',
    letterSpacing: -0.5,
  },

  cabecalhoSubtitulo: {
    fontSize: 12,
    color: '#837B75',
    marginTop: 3,
  },

  cabecalhoIcone: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#F0E8E2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  comercioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ECE7E1',
    marginBottom: 27,
  },

  comercioImagem: {
    width: '100%',
    height: 185,
    backgroundColor: '#E9E4DF',
  },

  comercioConteudo: {
    padding: 18,
  },

  statusLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  statusPonto: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#5D986D',
    marginRight: 7,
  },

  statusTexto: {
    fontSize: 10,
    letterSpacing: 1.1,
    fontWeight: '800',
    color: '#7B736D',
  },

  comercioNome: {
    fontSize: 22,
    fontWeight: '800',
    color: '#302721',
    lineHeight: 28,
    marginBottom: 12,
  },

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 7,
  },

  infoTexto: {
    flex: 1,
    marginLeft: 9,
    fontSize: 13,
    lineHeight: 19,
    color: '#77716C',
  },

  secaoTitulo: {
    fontSize: 18,
    fontWeight: '800',
    color: '#302721',
    letterSpacing: -0.3,
  },

  acaoPrincipal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.Principal,
    padding: 15,
    borderRadius: 17,
    marginTop: 14,
    minHeight: 88,
  },

  acaoIconePrincipal: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  acaoTextoContainer: {
    flex: 1,
    marginHorizontal: 12,
  },

  acaoTituloPrincipal: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },

  acaoDescricaoPrincipal: {
    color: '#F1E9E5',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  acaoSecundaria: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginTop: 10,
    minHeight: 88,
    borderWidth: 1,
    borderColor: '#ECE7E1',
  },

  acaoIconeSecundaria: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#F3ECE6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  acaoTituloSecundaria: {
    color: '#302721',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },

  acaoDescricaoSecundaria: {
    color: '#837B75',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },

  botaoPressionado: {
    opacity: 0.78,
  },

  secaoProdutos: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 19,
  },

  secaoProdutosTexto: {
    flex: 1,
    paddingRight: 10,
  },

  secaoSubtitulo: {
    color: '#837B75',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  contadorProdutos: {
    minWidth: 43,
    height: 43,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: '#F0E8E2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  contadorNumero: {
    fontSize: 17,
    fontWeight: '800',
    color: Cores.Principal,
  },

  listaCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  listaCabecalhoTexto: {
    color: '#8A817A',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  verTodos: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingLeft: 8,
  },

  verTodosTexto: {
    fontSize: 12,
    fontWeight: '800',
    color: Cores.Principal,
    marginRight: 3,
  },

  produtoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECE7E1',
    padding: 13,
    minHeight: 83,
  },

  iconeProduto: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#F4EDE7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  produtoInfo: {
    flex: 1,
    marginHorizontal: 12,
  },

  produtoNome: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    color: '#302721',
  },

  categoriaBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: '#F5F3F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    maxWidth: '100%',
  },

  categoriaTexto: {
    fontSize: 10,
    color: '#77716C',
  },

  produtoPreco: {
    fontSize: 13,
    fontWeight: '800',
    color: Cores.Principal,
    maxWidth: 105,
    textAlign: 'right',
  },

  vazioCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ECE7E1',
    paddingHorizontal: 22,
    paddingVertical: 27,
  },

  vazioIcone: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: '#F4EDE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  vazioTitulo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#302721',
    textAlign: 'center',
  },

  vazioTexto: {
    color: '#837B75',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },

  botaoCadastrar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Cores.Principal,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 19,
  },

  botaoCadastrarTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 7,
  },

  erroIcone: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: '#F4EDE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  erroTitulo: {
    fontSize: 17,
    fontWeight: '800',
    color: '#302721',
    textAlign: 'center',
  },

  erroTexto: {
    color: '#837B75',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },

  botaoVoltarErro: {
    backgroundColor: Cores.Principal,
    borderRadius: 12,
    paddingHorizontal: 25,
    paddingVertical: 12,
    marginTop: 20,
  },

  botaoVoltarErroTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
export const styles = StyleSheet.create({
  //produtos
  containerProdutos: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  containerLoadingProdutos: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
  },
  contentProdutos: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topBarProdutos: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  botaoVoltarProdutos: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#EAEAEA",
  },
  tituloHeaderProdutos: {
    fontSize: 18,
    fontWeight: "bold",
    color: Cores.Destaques,
  },
  subtituloHeaderProdutos: {
    fontSize: 13,
    color: "#666",
  },
  dataBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  dataTexto: {
    fontSize: 14,
    color: '#333',
  },
  listContentProdutos: {
    paddingBottom: 24,
    gap: 12,
  },
  cardProdutos: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeaderProdutos: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    paddingBottom: 6,
  },
  cardCategoriaProdutos: {
    fontSize: 11,
    fontWeight: "bold",
    color: Cores.Destaques || "#E67E22",
    backgroundColor: "#FFF3E0",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  cardPrecoProdutos: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  cardBodyProdutos: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginTop: 4,
  },
  iconeWrapperProdutos: {
    backgroundColor: "#F0F4F8",
    padding: 6,
    borderRadius: 8,
  },
  cardDescricaoProdutos: {
    flex: 1,
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
  emptyContainerProdutos: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyTextProdutos: {
    marginTop: 12,
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
  //anuncios

  safeAreaAnuncios: {
    flex: 1,
    //backgroundColor: Cores.verdeEscuro,
  },

  listAnuncios: {
    backgroundColor: Cores.fundo,
    flex: 1,
  },

  listContentAnuncios: {
    padding: 14,
    gap: 12,
  },

  cardAnuncios: {
    backgroundColor: Cores.fundo,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 12,
    borderColor: Cores.cinzaClaro,
    borderWidth: 1,
  },

  cardImageAnuncios: {
    width: 110,
    height: 84,
    margin: 8,
    borderRadius: 10,
  },

  cardBodyAnuncios: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 10,
    paddingLeft: 4,
  },

  cardNameAnuncios: {
    color: Cores.marrom,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 6,
  },
  precoAntigoAnuncios: {
    fontSize: 12,
    color: '#8A8A8A',
    textDecorationLine: 'line-through',
  },
  precoRowAnuncios: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 4,
  },
  cardComercioAnuncios: {
    fontSize: 13,
    color: '#8A8A8A',
    marginTop: 2,
  },
  cardVencidoAnuncios: {
    opacity: 0.5,
  },
  tagVencidoAnuncios: {
    fontSize: 11,
    color: '#8A8A8A',
    marginTop: 2,
  },

  //detalhes

  screenDetalhes: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },



  contentDetalhes: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 20,
  },
  cardDetalhes: {
    backgroundColor: Cores.branco,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardImageDetalhes: {
    width: 112,
    height: 112,
    borderRadius: 12,
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 4,
  },
  restaurantNameDetalhes: {
    color: Cores.marrom,
    fontWeight: "700",
    fontSize: 18,
    lineHeight: 22,
  },
  restaurantAddressDetalhes: {
    color: Cores.texto,
    fontSize: 14,
  },
  ratingWrapperDetalhes: {
    marginTop: 4,
  },
  starsRowDetalhes: {
    flexDirection: "row",
    gap: 4,
  },
  commentsLabelWrapperDetalhes: {
    alignSelf: "flex-start",
  },
  commentsLabelDetalhes: {
    color: Cores.marrom,
    fontWeight: "700",
    fontSize: 16,
  },
  commentsBoxDetalhes: {
    backgroundColor: Cores.fundo,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  commentLinesDetalhes: {
    flex: 1,
    gap: 6,
  },
  commentLineDetalhes: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(21, 27, 77, 0.6)",
  },
  commentThumbWrapperDetalhes: {
    width: 64,
    height: 64,
  },
  commentThumbDetalhes: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },

  averageSpendDetalhes: {
    textAlign: "center",
    fontSize: 14,
    color: Cores.texto,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  averageSpendValueDetalhes: {
    fontWeight: "700",
    color: Cores.Destaques,
  },
  semComentariosDetalhes: {
    color: 'gray',
    fontStyle: 'italic',
    paddingHorizontal: 15,
  },
  botaoComentariosDetalhes: {
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: Cores.Destaques,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

  },
  botaoFecharDetalhes: {
    position: 'absolute',
    top: 0, // ajusta conforme a altura do seu Header/SafeArea
    right: 0,
    zIndex: 10,
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: 'rgba(94, 93, 93, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoAvaliarDetalhes: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Cores.Destaques,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 12,
  },
  botaoAvaliarTextoDetalhes: {
    color: Cores.branco,
    fontWeight: 'bold',
    fontSize: 14,
  },
  produtoCardDetalhes: {
    width: 160,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  produtoCategoriaDetalhes: {
    fontSize: 11,
    color: Cores.Principal,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  produtoDescricaoDetalhes: {
    fontSize: 13,
    color: '#333',
    marginBottom: 8,
    minHeight: 34,
  },
  produtoPrecoDetalhes: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Cores.Destaques,
  },
  quantAvaliacoes: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Cores.amarelo,
  },
  //avaliar
  safeAreaAvaliar: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerAvaliar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  tituloAvaliar: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#241713',
  },
  conteudoAvaliar: {
    flex: 1,
    padding: 20,
  },
  nomeComercioAvaliar: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#241713',
    marginBottom: 24,
  },
  labelAvaliar: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  inputComentarioAvaliar: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    minHeight: 120,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#333',
  },
  inputGastoAvaliar: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    minHeight: 20,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#333',
  },
  botaoEnviarAvaliar: {
    backgroundColor: Cores.Destaques,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoEnviarAvaliarDesabilitado: {
    opacity: 0.5,
  },
  botaoEnviarAvaliarTexto: {
    color: Cores.branco,
    fontWeight: 'bold',
    fontSize: 15,
  },

  //home

  safeAreaHome: {
    flex: 1,
    //backgroundColor: Cores.verdeEscuro,
  },



  listHome: {
    backgroundColor: Cores.fundo,
    flex: 1,
  },

  listContentHome: {
    padding: 14,
    gap: 12,
  },

  cardHome: {
    backgroundColor: Cores.fundo,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 12,
    borderColor: Cores.cinzaClaro,
    borderWidth: 1,
  },

  cardImageHome: {
    width: 110,
    height: 84,
    margin: 8,
    borderRadius: 10,
  },

  cardBodyHome: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 10,
    paddingLeft: 4,
  },

  cardNameHome: {
    color: Cores.marrom,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 6,
  },

  starsRowHome: {
    flexDirection: 'row',
    gap: 2,
  },

  starHome: {
    fontSize: 20,
  },

  starFilledHome: {
    color: Cores.amarelo,
  },

  starEmptyHome: {
    color: Cores.cinzaClaro,
  },

  bottomNavHome: {
    backgroundColor: Cores.Principal,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    paddingBottom: 16,
  },

  navBtnHome: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navBtnActiveHome: {
    backgroundColor: Cores.amarelo,
  },

  navIconHome: {
    fontSize: 22,
  },

  //Cadastro

  safeAreaCadastro: {
    flex: 1,
    backgroundColor: Cores.Destaques,
  },
  containerCadastro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: Cores.fundo,
  },

  // Logo
  logoContainerCadastro: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  logoChargeCadastro: {
    fontFamily: Platform.OS === 'ios' ? 'Helvetica Neue' : 'sans-serif-light',
    fontSize: 36,
    fontWeight: '300', // Deixa a fonte fina
    fontStyle: 'normal',
    color: Cores.Destaques,
    letterSpacing: 0.5,
  },
  logoInCadastro: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir Next-Heavy' : 'sans-serif-condensed-black', // Ou 'Impact' / 'Arial Black'
    fontSize: 36,
    fontWeight: '900', // Deixa a fonte bem grossa/robusta
    fontStyle: 'normal',
    color: Cores.Principal,
    letterSpacing: -0.5,
  },

  // Card
  cardCadastro: {
    width: '100%',
    backgroundColor: Cores.Principal,
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitleCadastro: {
    fontSize: 18,
    fontWeight: '700',
    color: Cores.Destaques,
    letterSpacing: 3,
    marginBottom: 20,
  },

  // Inputs
  inputWrapperCadastro: {
    width: '100%',
    marginBottom: 12,
  },
  inputCadastro: {
    width: '100%',
    backgroundColor: Cores.fundo,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: Cores.Destaques,
    fontWeight: '500',
    borderWidth: 1,
    borderColor: Cores.cinzaClaro,
  },
  inputErrorCadastro: {
    borderWidth: 1.5,
    borderColor: Cores.amarelo,
  },
  errorTextCadastro: {
    color: Cores.Destaques,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  passwordContainer: {
    position: 'relative',
    justifyContent: 'center',
  },

  passwordInput: {
    paddingRight: 80,
  },

  passwordButton: {
    position: 'absolute',
    right: 15,
    height: '100%',
    justifyContent: 'center',
  },

  passwordButtonText: {
    color: '#8FA8C8',
    fontSize: 14,
    fontWeight: '600',
  },

  // Botão
  buttonCadastro: {
    width: '100%',
    backgroundColor: Cores.Destaques,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: Cores.amarelo,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonDisabledCadastro: {
    opacity: 0.7,
  },
  buttonTextCadastro: {
    color: Cores.branco,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },

  // Link login
  loginLinkContainerCadastro: {
    marginTop: 20,
    padding: 8,
  },
  loginTextCadastro: {
    color: Cores.Principal,
    fontSize: 14,
  },
  loginLinkCadastro: {
    fontWeight: '700',
    textDecorationLine: 'underline',
    color: Cores.Destaques,
  },

  //comerciante

  safeAreaComerciante: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },

  headerComerciante: {
    backgroundColor: Cores.Principal,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  tituloPillComerciante: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
  },

  tituloPillTextComerciante: {
    color: Cores.branco,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'capitalize', // "Meus comércios" em vez de tudo minúsculo/maiúsculo misto
  },

  circleButtonComerciante: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },

  listComerciante: {
    flex: 1,
  },

  listContentComerciante: {
    padding: 14,
  },

  columnWrapperComerciante: {
    justifyContent: 'space-between',
  },

  cardComerciante: {
    width: '48%',
    backgroundColor: Cores.Principal,
    borderRadius: 18,
    padding: 8,
    marginBottom: 14,
    alignItems: 'center',
  },

  cardImageComerciante: {
    width: '100%',
    height: 130,
    borderRadius: 14,
  },

  cardNameComerciante: {
    color: Cores.branco,
    fontWeight: '700',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 2,
    textAlign: 'center',
  },

  emptyComerciante: {
    padding: 24,
    alignItems: 'center',
  },

  emptyTextComerciante: {
    color: 'gray',
    textAlign: 'center',
  },

  addCardComerciante: {
    width: '48%',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: Cores.Principal,
    borderStyle: 'dashed',
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },

  addCardTextComerciante: {
    color: Cores.Principal,
    fontWeight: '700',
    fontSize: 13,
    marginTop: 6,
  },
});
export const estilosPerfilCliente = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FAF8F5',
    },

    scroll: {
        flex: 1,
    },

    conteudo: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 28,
    },

    perfilCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        paddingHorizontal: 22,
        paddingTop: 25,
        paddingBottom: 19,
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F0E9E2',
        marginBottom: 29,
    },

    decoracaoSuperior: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 7,
        backgroundColor: Cores.Principal,
    },

    avatarContainer: {
        marginTop: 2,
        marginBottom: 15,
        position: 'relative',
    },

    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F1E8DF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: '#FFFFFF',
    },

    selo: {
        position: 'absolute',
        right: 1,
        bottom: 3,
        width: 25,
        height: 25,
        borderRadius: 13,
        backgroundColor: Cores.Principal,
        borderWidth: 3,
        borderColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    nomePerfil: {
        fontSize: 23,
        fontWeight: '800',
        color: Cores.texto,
        textAlign: 'center',
        marginBottom: 7,
    },

    descricaoPerfil: {
        fontSize: 14,
        lineHeight: 21,
        color: '#77716C',
        textAlign: 'center',
        maxWidth: 270,
    },

    divisorPerfil: {
        height: 1,
        backgroundColor: '#F0EBE5',
        width: '100%',
        marginTop: 21,
        marginBottom: 15,
    },

    mensagemLocal: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
    },

    textoLocal: {
        fontSize: 13,
        fontWeight: '600',
        color: Cores.Principal,
    },

    secao: {
        marginBottom: 27,
    },

    cabecalhoSecao: {
        marginBottom: 12,
        paddingHorizontal: 2,
    },

    tituloSecao: {
        fontSize: 19,
        fontWeight: '800',
        color: Cores.texto,
        marginBottom: 5,
    },

    subtituloSecao: {
        fontSize: 13,
        lineHeight: 19,
        color: '#89817A',
    },

    cardMenu: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        paddingHorizontal: 13,
        borderWidth: 1,
        borderColor: '#F0E9E2',
    },

    itemMenu: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 2,
        minHeight: 77,
    },

    iconeContainer: {
        width: 45,
        height: 45,
        borderRadius: 14,
        backgroundColor: '#F3EDE6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    iconeDestrutivo: {
        backgroundColor: '#FBEDEC',
    },

    textosItem: {
        flex: 1,
        paddingRight: 8,
    },

    textoItem: {
        fontSize: 15,
        fontWeight: '700',
        color: Cores.texto,
        marginBottom: 5,
    },

    textoDestrutivo: {
        color: '#B83B35',
    },

    descricaoItem: {
        fontSize: 12,
        lineHeight: 17,
        color: '#89817A',
    },

    divisorItem: {
        height: 1,
        backgroundColor: '#F1ECE7',
        marginLeft: 59,
    },

    rodape: {
        alignItems: 'center',
        paddingTop: 5,
        paddingBottom: 10,
        gap: 8,
    },

    textoRodape: {
        fontSize: 12,
        color: '#89817A',
        textAlign: 'center',
    },

    versao: {
        fontSize: 11,
        color: '#AAA29B',
        marginTop: 2,
    },
});

