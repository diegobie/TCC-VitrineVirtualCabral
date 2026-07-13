import { StyleSheet } from 'react-native';
import {Cores} from '../../globais/cores';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    //backgroundColor: Cores.verdeEscuro,
  },



  list: {
    backgroundColor: Cores.fundo,
    flex: 1,
  },

  listContent: {
    padding: 14,
    gap: 12,
  },

  card: {
    backgroundColor: Cores.fundo,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 12,
    borderColor: Cores.cinzaClaro,
    borderWidth: 1,
  },

  cardImage: {
    width: 110,
    height: 84,
    margin: 8,
    borderRadius: 10,
  },

  cardBody: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 10,
    paddingLeft: 4,
  },

  cardName: {
    color: Cores.verdeEscuro,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 6,
  },

  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },

  star: {
    fontSize: 20,
  },

  starFilled: {
    color: Cores.laranja,
  },

  starEmpty: {
    color: Cores.cinza,
  },

  bottomNav: {
    backgroundColor: Cores.verdeEscuro,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    paddingBottom: 16,
  },

  navBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navBtnActive: {
    backgroundColor: Cores.laranja,
  },

  navIcon: {
    fontSize: 22,
  },
});