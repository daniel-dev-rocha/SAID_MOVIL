import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'said_access_token';

export const tokenStorage = {
  async get() {
    return SecureStore.getItemAsync(TOKEN_KEY);
  },
  async set(token: string) {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  },
  async clear() {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};
