import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity, // 🔥 tambah ini
} from "react-native";

/*
  🔥 FIX:
  - Tambah TouchableOpacity
  - Supaya bisa klik ke detail
*/

export default function GearCard({ item, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress} // 🔥 trigger navigation
    >
      <Image source={{ uri: item.img }} style={styles.image} />

      <View style={styles.cardContent}>
        <Text style={styles.category}>{item.kategori}</Text>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.desc}>{item.desc}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    marginBottom: 16,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 160,
  },

  cardContent: {
    padding: 14,
  },

  category: {
    color: "#22C55E",
    fontSize: 12,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#E5E7EB",
  },

  desc: {
    color: "#CBD5F5",
  },
});