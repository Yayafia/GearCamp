import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { useRouter } from "expo-router";

/*
  Card katalog reusable
  ketika diklik akan menuju halaman detail gear
*/

export default function GearCard({ item }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/detailgear",
          params: {
            title: item.title,
            desc: item.desc,
            category: item.kategori,

            /*
              kirim gambar asli dari item katalog
              agar halaman detail menyesuaikan
            */
            img: item.img,
          },
        })
      }
    >
      {/* Gambar gear */}
      <Image
        source={{ uri: item.img }}
        style={styles.image}
      />

      <View style={styles.cardContent}>
        {/* Kategori warna hijau */}
        <Text style={styles.category}>
          {item.kategori}
        </Text>

        {/* Nama gear */}
        <Text style={styles.cardTitle}>
          {item.title}
        </Text>

        {/* Deskripsi */}
        <Text style={styles.desc}>
          {item.desc}
        </Text>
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
    marginBottom: 4,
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