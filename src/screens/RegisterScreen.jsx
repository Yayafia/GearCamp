import { useState } from "react";

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

/*
  🔥 IMPORT SUPABASE
*/
import { supabase } from "../libs/supabase";

/*
  🔥 REGISTER SCREEN
*/

export default function RegisterScreen({ navigation }) {

  /*
    🔹 STATE
  */
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  /*
    🔥 REGISTER USER
  */
  const registerUser = async () => {

    /*
      🔥 VALIDASI
    */
    if (!username || !password) {
      Alert.alert("Error", "Data tidak boleh kosong");
      return;
    }

    try {

      /*
        🔥 INSERT KE SUPABASE
      */
      const { error } = await supabase
        .from("users")
        .insert([
          {
            username: username,
            password: password,
          },
        ]);

      /*
        🔥 CEK ERROR
      */
      if (error) {
        console.log(error);
        Alert.alert("Error", "Register gagal");
        return;
      }

      /*
        🔥 BERHASIL
      */
      Alert.alert("Berhasil", "Register berhasil");

      navigation.replace("MainApp", {
        username,
      });

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>

      {/* 🔹 TITLE */}
      <Text style={styles.title}>Register</Text>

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

      {/* 🔹 BUTTON REGISTER */}
      <TouchableOpacity
        style={styles.button}
        onPress={registerUser}
      >
        <Text style={styles.buttonText}>Register</Text>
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
    fontSize: 32,
    fontWeight: "bold",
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
});