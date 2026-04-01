import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

export default function AddGear() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");

  const simpanGear = () => {
    if (!nama || !kategori) {
      Alert.alert("Error", "Isi semua data");
      return;
    }

    Alert.alert("Berhasil", "Gear ditambahkan");
    router.replace("/gear/listgearsaya");
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nama Gear"
        placeholderTextColor="#999"
        style={styles.input}
        value={nama}
        onChangeText={setNama}
      />

      <TextInput
        placeholder="Kategori"
        placeholderTextColor="#999"
        style={styles.input}
        value={kategori}
        onChangeText={setKategori}
      />

      <Button title="Simpan Gear" onPress={simpanGear} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#FFF",
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
  },
});