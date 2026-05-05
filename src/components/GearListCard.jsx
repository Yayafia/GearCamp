import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Picker } from "@react-native-picker/picker";

/*
  🔹 CARD LIST GEAR SAYA
  - Digunakan di GearListScreen
  - Support edit, hapus, ubah status
*/

export default function GearListCard({
  item,
  onDelete,
  onEdit,
  onStatusChange,
}) {
  return (
    <View style={styles.card}>
      
      {/* 🔹 Nama Gear */}
      <Text style={styles.nama}>{item.nama}</Text>

      {/* 🔹 Kategori */}
      <Text style={styles.kategori}>{item.kategori}</Text>

      {/* 🔹 Dropdown status */}
      <Picker
        selectedValue={item.status}
        style={styles.picker}
        dropdownIconColor="#FFF"
        onValueChange={(value) =>
          onStatusChange(item.id, value)
        }
      >
        <Picker.Item label="⏳ Belum Dicek" value="Belum Dicek" />
        <Picker.Item label="✅ Siap" value="Siap" />
      </Picker>

      {/* 🔹 Tombol aksi */}
      <View style={styles.actionRow}>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.delete}>Hapus</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },
  nama: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  kategori: {
    color: "#94A3B8",
    marginTop: 4,
  },
  picker: {
    color: "#FFF",
    marginTop: 8,
    backgroundColor: "#0F172A",
  },
  actionRow: {
    flexDirection: "row",
    marginTop: 10,
    gap: 20,
  },
  edit: {
    color: "#38BDF8",
    fontWeight: "bold",
  },
  delete: {
    color: "#EF4444",
    fontWeight: "bold",
  },
});