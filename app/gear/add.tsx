import React, { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";

export default function AddGear() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Tenda");

  const simpanGear = () => {
    if (!nama) {
      Alert.alert("Error", "Nama gear wajib diisi");
      return;
    }

    Alert.alert("Berhasil", "Gear ditambahkan");
    router.replace("/gear/listgearsaya");
  };

  return (
    <View style={styles.container}>
      {/* Input Nama Gear */}
      <TextInput
        placeholder="Nama Gear"
        placeholderTextColor="#999"
        style={styles.input}
        value={nama}
        onChangeText={setNama}
      />

      {/* Dropdown Kategori */}
      <Picker
        selectedValue={kategori}
        dropdownIconColor="#FFF"
        style={styles.picker}
        onValueChange={(value) => setKategori(value)}
      >
        <Picker.Item label="Tenda" value="Tenda" />
        <Picker.Item label="Sleeping" value="Sleeping" />
        <Picker.Item label="Cooking" value="Cooking" />
        <Picker.Item label="Lampu" value="Lampu" />
        <Picker.Item label="Carrier" value="Carrier" />
        <Picker.Item label="Matras" value="Matras" />
        <Picker.Item label="Jaket Outdoor" value="Jaket Outdoor" />
      </Picker>

      <TouchableOpacity
        style={styles.button}
        onPress={simpanGear}
      >
        <Text style={styles.buttonText}>Simpan Gear</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#020617",
    padding:20,
  },

  input:{
    backgroundColor:"#1E293B",
    color:"#FFF",
    padding:12,
    marginBottom:12,
    borderRadius:10,
  },

  picker:{
    backgroundColor:"#1E293B",
    color:"#FFF",
    borderRadius:10,
    marginBottom:16,
  },

  button:{
    backgroundColor:"#22C55E",
    padding:14,
    borderRadius:12,
    alignItems:"center",
  },

  buttonText:{
    color:"#FFF",
    fontWeight:"bold",
  },
});