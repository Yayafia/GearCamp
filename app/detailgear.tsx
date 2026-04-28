import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";

/*
  Screen Detail Gear
  digunakan untuk menampilkan detail gear
  dari halaman Home maupun Katalog
*/

export default function DetailGearScreen() {
  const router = useRouter();

  /*
    mengambil data dari halaman sebelumnya
    menggunakan params dari router.push()
  */
  const params = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* 
        Gambar gear
        Jika dari katalog → memakai gambar asli item
        Jika dari home → memakai default image
      */}
      <Image
        source={{
          uri:
            params.img ||
            "https://images.unsplash.com/photo-1504280390368-397dc5d6f5c8",
        }}
        style={styles.image}
      />

      {/* Kategori gear */}
      <Text style={styles.category}>
        {params.category || "Camping Gear"}
      </Text>

      {/* Nama gear */}
      <Text style={styles.title}>
        {params.title || "Detail Gear"}
      </Text>

      {/* Deskripsi gear */}
      <Text style={styles.desc}>
        {params.desc ||
          "Perlengkapan outdoor berkualitas untuk kebutuhan camping dan hiking."}
      </Text>

      {/* Tombol kembali */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/*
  Styling halaman detail gear
*/

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  image: {
    width: "100%",
    height: 240,
    borderRadius: 18,
    marginBottom: 20,
  },

  category: {
    color: "#22C55E",
    fontSize: 14,
    marginBottom: 6,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E5E7EB",
    marginBottom: 10,
  },

  desc: {
    color: "#CBD5E1",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 30,
  },

  backButton: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  backText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});