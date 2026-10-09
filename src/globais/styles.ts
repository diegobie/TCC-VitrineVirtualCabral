import { StyleSheet, Platform } from 'react-native';
import { Cores } from './cores';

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
    color: Cores.Principal,
  },
  subtituloHeaderProdutos: {
    fontSize: 13,
    color: "#666",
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
