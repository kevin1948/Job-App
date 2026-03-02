import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Alert } from "react-native";
import { getUser, saveSession } from "../storage/authStorage";
export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = async () => {
  if (!email || !password) {
    Alert.alert("Missing info", "Enter email and password");
    return;
  }

  const savedUser = await getUser();

  if (!savedUser) {
    Alert.alert("No account found", "Please register first");
    return;
  }

  if (
    savedUser.email === email.toLowerCase() &&
    savedUser.password === password
  ) {
    await saveSession({ name: savedUser.name, email: savedUser.email });
    navigation.replace("Home");
  } else {
    Alert.alert("Invalid login", "Wrong email or password");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back 👋</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <TouchableOpacity style={styles.btn} onPress={onLogin}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>New user? Create account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  btn: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 6,
    backgroundColor: "#2563EB",
  },
  btnText: { color: "white", fontWeight: "700" },
  link: { marginTop: 16, textAlign: "center", fontWeight: "600" },
});