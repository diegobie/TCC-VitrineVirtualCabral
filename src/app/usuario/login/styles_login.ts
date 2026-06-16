import { StyleSheet, Platform } from 'react-native';

const DARK_BLUE = '#1B2F4E';
const ORANGE = '#FF6B00';
const LIGHT_BLUE_BG = '#627D98';
const CARD_BG = '#F0F4F8';
const WHITE = '#FFFFFF';
const ERROR_RED = '#FF4444';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: LIGHT_BLUE_BG,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: LIGHT_BLUE_BG,
  },

  // Logo
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  logoIn: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 36,
    fontStyle: 'italic',
    color: ORANGE,
    letterSpacing: -1,
  },
  logoCharge: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 36,
    fontStyle: 'italic',
    color: DARK_BLUE,
    letterSpacing: -1,
  },

  // Card
  card: {
    width: '100%',
    backgroundColor: CARD_BG,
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
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: ORANGE,
    letterSpacing: 3,
    marginBottom: 20,
  },

  // Inputs
  inputWrapper: {
    width: '100%',
    marginBottom: 12,
  },
  input: {
    width: '100%',
    backgroundColor: DARK_BLUE,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: WHITE,
    fontWeight: '500',
  },
  inputError: {
    borderWidth: 1.5,
    borderColor: ERROR_RED,
  },
  errorText: {
    color: ERROR_RED,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },

  // Botão
  button: {
    width: '100%',
    backgroundColor: ORANGE,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: ORANGE,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },

  // Link login
  loginLinkContainer: {
    marginTop: 20,
    padding: 8,
  },
  loginText: {
    color: DARK_BLUE,
    fontSize: 14,
  },
  loginLink: {
    fontWeight: '700',
    textDecorationLine: 'underline',
    color: DARK_BLUE,
  },
});