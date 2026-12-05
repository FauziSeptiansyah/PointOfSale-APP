import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { User } from '@/src/core/types/auth.types';

const SESSION_KEY = 'pos_session';
const isWeb = Platform.OS === 'web';

interface StoredSession {
  user: User;
}

// expo-secure-store punya no-op stub di web (Keychain/Keystore gak ada di browser),
// jadi khusus web kita pakai AsyncStorage (localStorage) sebagai gantinya.
async function readRaw(key: string): Promise<string | null> {
  return isWeb ? AsyncStorage.getItem(key) : SecureStore.getItemAsync(key);
}

async function writeRaw(key: string, value: string): Promise<void> {
  if (isWeb) {
    await AsyncStorage.setItem(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
}

async function removeRaw(key: string): Promise<void> {
  if (isWeb) {
    await AsyncStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
}

export async function getSession(): Promise<User | null> {
  const raw = await readRaw(SESSION_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as StoredSession;
    return parsed.user;
  } catch {
    return null;
  }
}

export async function setSession(user: User): Promise<void> {
  await writeRaw(SESSION_KEY, JSON.stringify({ user } satisfies StoredSession));
}

export async function clearSession(): Promise<void> {
  await removeRaw(SESSION_KEY);
}
