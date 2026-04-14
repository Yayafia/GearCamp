import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function EditGear() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [namaGear, setNamaGear] = useState(
    (params.nama as string) || ""
  );

  const [kategori, setKategori] = useState(
    (params.kategori as string) || "Tenda"
  );

  const handleUpdate = () => {
    if (!namaGear) {
      Alert.alert("Error", "Nama gear wajib diisi");
      return;
    }

    Alert.alert("Berhasil", "Gear berhasil diperbarui!");
    router.replace("/gear/listgearsaya");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Gear</Text>

      <TextInput
        style={styles.input}
        value={namaGear}
        onChangeText={setNamaGear}
        placeholder="Nama Gear"
        placeholderTextColor="#94A3B8"
      />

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
        onPress={handleUpdate}
      >
        <Text style={styles.buttonText}>Update Gear</Text>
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

  title:{
    fontSize:24,
    fontWeight:"bold",
    color:"#FFF",
    marginBottom:20,
  },

  input:{
    backgroundColor:"#1E293B",
    color:"#FFF",
    padding:14,
    borderRadius:12,
    marginBottom:16,
  },

  picker:{
    backgroundColor:"#1E293B",
    color:"#FFF",
    borderRadius:12,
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