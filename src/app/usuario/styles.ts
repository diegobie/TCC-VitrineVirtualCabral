import { StyleSheet, Platform } from 'react-native';
import {Cores} from '../globais/cores';



export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Cores.rosaDestaques,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: Cores.fundo,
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
    color: Cores.amarelo,
    letterSpacing: -1,
  },
  logoCharge: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 36,
    fontStyle: 'italic',
    color: Cores.laranjaPrincipal,
    letterSpacing: -1,
  },

  // Card
  card: {
    width: '100%',
    backgroundColor: Cores.laranjaPrincipal,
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
    color: Cores.amarelo,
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
    backgroundColor: Cores.fundo,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: Cores.laranjaPrincipal,
    fontWeight: '500',
    borderWidth: 1,
    borderColor: Cores.cinzaClaro,
  },
  inputError: {
    borderWidth: 1.5,
    borderColor: Cores.amarelo,
  },
  errorText: {
    color: Cores.amarelo,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },

  // Botão
  button: {
    width: '100%',
    backgroundColor: Cores.amarelo,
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
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: Cores.branco,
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
    color: Cores.laranjaPrincipal,
    fontSize: 14,
  },
  loginLink: {
    fontWeight: '700',
    textDecorationLine: 'underline',
    color: Cores.rosaDestaques,
  },
});


