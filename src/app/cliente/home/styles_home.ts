import { StyleSheet } from 'react-native';

const COLORS = {
  navyDark: '#1B3A8C',
  navyMid: '#2B56C8',
  skyBlue: '#C8D8F0',
  gold: '#F5A623',
  white: '#FFFFFF',
  starEmpty: '#555F7A',
};

export { COLORS };

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.navyDark,
  },

  header: {
    backgroundColor: COLORS.navyDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerIcon: {
    fontSize: 18,
  },

  headerTitleContainer: {
    backgroundColor: COLORS.navyMid,
    paddingHorizontal: 32,
    paddingVertical: 8,
    borderRadius: 20,
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  list: {
    backgroundColor: COLORS.skyBlue,
    flex: 1,
  },

  listContent: {
    padding: 14,
    gap: 12,
  },

  card: {
    backgroundColor: COLORS.navyDark,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 12,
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
    color: COLORS.white,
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
    color: COLORS.gold,
  },

  starEmpty: {
    color: COLORS.starEmpty,
  },

  bottomNav: {
    backgroundColor: COLORS.navyDark,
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
    backgroundColor: COLORS.gold,
  },

  navIcon: {
    fontSize: 22,
  },
});