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
    color: Cores.marrom,
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
    marginBottom: 6,
  },
  precoAntigo: {
  fontSize: 12,
  color: '#8A8A8A',
  textDecorationLine: 'line-through',
},
precoRow: {
  flexDirection: 'row',
  alignItems: 'baseline',
  gap: 6,
  marginTop: 4,
},
cardComercio: {
  fontSize: 13,
  color: '#8A8A8A',
  marginTop: 2,
},
cardVencido: {
  opacity: 0.5,
},
tagVencido: {
  fontSize: 11,
  color: '#8A8A8A',
  marginTop: 2,
},
});