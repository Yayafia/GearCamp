import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";

/*
=================================
GEARCAMP - EDIT GEAR
CRUD → UPDATE
=================================
*/

export default function EditGear() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // ambil data dari halaman sebelumnya
  const [namaGear, setNamaGear] = useState(
    (params.nama as string) || ""
  );

  const [deskripsi, setDeskripsi] = useState(
    (params.desc as string) || ""
  );

  const handleUpdate = () => {
    if (!namaGear || !deskripsi) {
      Alert.alert("Error", "Semua field wajib diisi");
      return;
    }

    // nanti bisa diganti database / async storage
    Alert.alert("Berhasil", "Gear berhasil diperbarui!");

    router.replace("/gear/listgearsaya");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>Edit Gear</Text>

      {/* INPUT NAMA */}
      <TextInput
        style={styles.input}
        placeholder="Nama Gear"
        placeholderTextColor="#94A3B8"
        value={namaGear}
        onChangeText={setNamaGear}
      />

      {/* INPUT DESKRIPSI */}
      <TextInput
        style={[styles.input, { height: 120 }]}
        placeholder="Deskripsi Gear"
        placeholderTextColor="#94A3B8"
        multiline
        value={deskripsi}
        onChangeText={setDeskripsi}
      />

      {/* BUTTON UPDATE */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdate}
      >
        <Text style={styles.buttonText}>Update Gear</Text>
      </TouchableOpacity>

      {/* BUTTON BATAL */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.cancelBtn}
      >
        <Text style={styles.cancelText}>Batal</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* ================= STYLE ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E5E7EB",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 14,
    color: "#E5E7EB",
    marginBottom: 16,
  },

  button: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  cancelBtn: {
    alignItems: "center",
    marginTop: 15,
  },

  cancelText: {
    color: "#94A3B8",
    fontSize: 14,
  },
});