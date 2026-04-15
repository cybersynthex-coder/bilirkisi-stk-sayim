import AsyncStorage from '@react-native-async-storage/async-storage';

export const REYON_STORAGE_KEY = '@bedss_reyonlar';
export const SAYIM_STORAGE_KEY = '@bedss_sayim';

export const getStoredData = async (key) => {
  const data = await AsyncStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const saveStoredData = async (key, value) => {
  return AsyncStorage.setItem(key, JSON.stringify(value));
};
