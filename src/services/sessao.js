import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

let tokenEmMemoria = null;

async function usarSecureStore() {
  return Platform.OS !== 'web' && (await SecureStore.isAvailableAsync());
}

// Login simplificado: gera o token da sessao e guarda de forma segura
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  tokenEmMemoria = token;

  if (await usarSecureStore()) {
    await SecureStore.setItemAsync('token', token);
  }

  return token;
}

export async function obterToken() {
  if (await usarSecureStore()) {
    return SecureStore.getItemAsync('token');
  }
  return tokenEmMemoria;
}
