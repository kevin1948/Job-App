import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "jobapp_user";
const SESSION_KEY = "jobapp_session";

export async function saveUser(user) {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function getUser() {
  const data = await AsyncStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}

export async function saveSession(user) {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export async function getSession() {
  const data = await AsyncStorage.getItem(SESSION_KEY);
  return data ? JSON.parse(data) : null;
}

export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY);
}