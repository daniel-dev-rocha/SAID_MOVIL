import { Platform } from 'react-native';

const DEV_API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:8000' : 'http://localhost:8000';

export const ENV = {
  API_URL: process.env.EXPO_PUBLIC_API_URL ?? DEV_API_URL,
};
