import React, { useRef, useEffect } from "react"; 
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
} from "react-native";

/*
  PENJELASAN:
  File ini digunakan untuk menampilkan detail gear yang dipilih dari halaman sebelumnya.
  Tidak ada fitur edit/hapus, hanya menampilkan informasi dan tombol kembali.
*/

export default function DetailGearScreen({ route, navigation }) {

  /*
    🔹 SAFE PARAM
    Mengambil data yang dikirim dari halaman sebelumnya (route params).
    Jika data kosong, akan menggunakan nilai default.
  */
  const params = route?.params || {};

  const title = params.title || "Detail Gear";
  const kategori = params.kategori || "Camping Gear";
  const desc =
    params.desc ||
    "Perlengkapan outdoor berkualitas untuk kebutuhan camping.";
  const img =
    params.img ||
    "https://images.unsplash.com/photo-1504280390368-397dc5d6f5c8";

  /*
    🔹 ANIMASI (STATE)
    fadeAnim → untuk opacity (muncul perlahan)
    slideAnim → untuk pergeseran posisi (dari bawah ke atas)
  */
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  /*
    🔹 USE EFFECT
    Menjalankan animasi saat screen pertama kali dibuka
  */
  useEffect(() => {
    Animated.parallel([
      /*
        🔥 ANIMASI FADE
        opacity dari 0 → 1
      */
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),

      /*
        🔥 ANIMASI SLIDE
        posisi dari bawah (40) → ke posisi normal (0)
      */
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>

      {/* 🔹 IMAGE GEAR */}
      {/* 
        Menggunakan Animated.Image
        agar gambar bisa dianimasikan (fade + slide)
      */}
      <Animated.Image
        source={{ uri: img }}
        style={[
          styles.image,
          {
            opacity: fadeAnim, // efek fade
            transform: [{ translateY: slideAnim }], // efek naik
          },
        ]}
      />

      {/* 🔹 KONTEN TEXT */}
      {/*
        Dibungkus Animated.View
        agar teks ikut animasi fade + slide
      */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <Text style={styles.category}>{kategori}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{desc}</Text>
      </Animated.View>

      {/* 🔹 TOMBOL KEMBALI */}
      {/*
        Tombol ini digunakan untuk kembali ke halaman sebelumnya
        menggunakan navigation.goBack()
      */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>

    </View>
  );
}

/*
  🔹 STYLE
  Digunakan untuk mengatur tampilan UI
*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  /* 🔹 STYLE GAMBAR */
  image: {
    width: "100%",
    height: 240,
    borderRadius: 16,
    marginBottom: 20,
  },

  /* 🔹 KATEGORI */
  category: {
    color: "#22C55E",
  },

  /* 🔹 JUDUL */
  title: {
    fontSize: 24,
    color: "#E5E7EB",
  },

  /* 🔹 DESKRIPSI */
  desc: {
    color: "#CBD5F5",
  },

  /* 🔹 TOMBOL KEMBALI */
  backButton: {
    backgroundColor: "#22C55E",
    padding: 12,
    marginTop: 20,
    borderRadius: 10,
  },

  backText: {
    color: "#FFF",
    textAlign: "center",
  },
});