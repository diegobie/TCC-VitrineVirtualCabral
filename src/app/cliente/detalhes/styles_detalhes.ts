import { StyleSheet } from 'react-native';
import { Cores } from '../../globais/cores';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },



  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 20,
  },
  card: {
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
  cardImage: {
    width: 112,
    height: 112,
    borderRadius: 12,
  },
  cardInfo: {
    flex: 1,
    justifyContent: "center",
    gap: 4,
  },
  restaurantName: {
    color: Cores.verdeEscuro,
    fontWeight: "700",
    fontSize: 18,
    lineHeight: 22,
  },
  restaurantAddress: {
    color: Cores.verdePrincipal,
    fontSize: 14,
  },
  ratingWrapper: {
    marginTop: 4,
  },
  starsRow: {
    flexDirection: "row",
    gap: 4,
  },
  commentsLabelWrapper: {
    alignSelf: "flex-start",
  },
  commentsLabel: {
    color: Cores.verdeEscuro,
    fontWeight: "700",
    fontSize: 16,
  },
  commentsBox: {
    backgroundColor: Cores.fundo,
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  commentLines: {
    flex: 1,
    gap: 6,
  },
  commentLine: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(21, 27, 77, 0.6)",
  },
  commentThumbWrapper: {
    width: 64,
    height: 64,
  },
  commentThumb: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  extraBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    backgroundColor: Cores.verdeEscuro,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: Cores.fundo,
  },
  extraBadgeText: {
    color: Cores.branco,
    fontSize: 11,
    fontWeight: "700",
  },
  averageSpend: {
    textAlign: "center",
    fontSize: 14,
    color: Cores.verdePrincipal,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  averageSpendValue: {
    fontWeight: "700",
    color: Cores.verdeEscuro,
  },
  semComentarios: {
    color: 'gray',
    fontStyle: 'italic',
    paddingHorizontal: 15,
  },
  botaoComentarios: {
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: Cores.laranja,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    
  }
});