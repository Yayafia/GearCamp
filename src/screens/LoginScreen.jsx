import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";

/*
  🔥 LOGIN SCREEN
  User bebas login sementara
*/

export default function LoginScreen({ navigation }) {

  /*
    🔹 STATE INPUT
  */
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>

      {/* 🔹 TITLE */}
      <Text style={styles.title}>GearCamp</Text>

      <Text style={styles.subtitle}>
        Login untuk masuk ke aplikasi
      </Text>

      {/* 🔹 INPUT USERNAME */}
      <TextInput
        placeholder="Username"
        placeholderTextColor="#888"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />

      {/* 🔹 INPUT PASSWORD */}
      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      {/* 🔹 BUTTON LOGIN */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.replace("MainApp", {
            username,
          })
        }
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* 🔹 PINDAH REGISTER */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
      >
        <Text style={styles.registerText}>
          Belum punya akun? Register
        </Text>
      </TouchableOpacity>

    </View>
  );
}

/*
  🔹 STYLE
*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    color: "#22C55E",
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#CBD5F5",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "#1E293B",
    color: "#FFF",
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },

  button: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  registerText: {
    color: "#38BDF8",
    textAlign: "center",
    marginTop: 20,
  },
});