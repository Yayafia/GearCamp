import React, { useRef, useEffect } from "react"; 
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  ScrollView, // 🔥 TAMBAHAN: supaya konten bisa discroll
} from "react-native";

/*
  PENJELASAN:
  File ini digunakan untuk menampilkan detail gear
  yang dipilih dari halaman sebelumnya.

  Screen ini menerima data dari:
  - HomeScreen
  - KatalogScreen

  Tidak ada fitur edit dan hapus.
  Hanya menampilkan detail gear + tombol kembali.
*/

export default function DetailGearScreen({ route, navigation }) {

  /*
    🔹 SAFE PARAM
    Mengambil data dari route params.
    Jika kosong → gunakan default value
  */
  const params = route?.params || {};

  /*
    🔹 DATA GEAR
    Data dikirim dari screen sebelumnya
  */
  const title = params.title || "Detail Gear";

  const kategori =
    params.kategori || "Camping Gear";

  const desc =
    params.desc ||
    "Perlengkapan outdoor berkualitas untuk kebutuhan camping.";

  const img =
    params.img ||
    "https://images.unsplash.com/photo-1504280390368-397dc5d6f5c8";

  /*
    🔹 STATE ANIMASI
    fadeAnim  → efek muncul perlahan
    slideAnim → efek naik dari bawah
  */
  const fadeAnim =
    useRef(new Animated.Value(0)).current;

  const slideAnim =
    useRef(new Animated.Value(40)).current;

  /*
    🔹 USE EFFECT
    Menjalankan animasi saat halaman dibuka
  */
  useEffect(() => {

    Animated.parallel([

      /*
        🔥 ANIMASI FADE
        opacity: 0 → 1
      */
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),

      /*
        🔥 ANIMASI SLIDE
        posisi bawah → normal
      */
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),

    ]).start();

  }, []);

  return (

    /*
      🔥 FIX:
      Tambahkan ScrollView
      supaya aman jika layar kecil
    */
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* ================= IMAGE ================= */}
      {/*
        Animated.Image digunakan
        agar gambar ikut animasi
      */}
      <Animated.Image
        source={{ uri: img }}
        style={[
          styles.image,
          {
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
            ],
          },
        ]}
      />

      {/* ================= CONTENT ================= */}
      {/*
        Animated.View digunakan
        agar text ikut animasi
      */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [
            { translateY: slideAnim },
          ],
        }}
      >

        {/* 🔹 KATEGORI */}
        <Text style={styles.category}>
          {kategori}
        </Text>

        {/* 🔹 JUDUL */}
        <Text style={styles.title}>
          {title}
        </Text>

        {/* 🔹 DESKRIPSI */}
        <Text style={styles.desc}>
          {desc}
        </Text>

      </Animated.View>

      {/* ================= BUTTON ================= */}
      {/*
        Tombol kembali
        menuju halaman sebelumnya
      */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>
          Kembali
        </Text>
      </TouchableOpacity>

      {/* 🔥 SPACING BAWAH */}
      <View style={{ height: 30 }} />

    </ScrollView>
  );
}

/*
  ================= STYLE =================
  Mengatur tampilan UI
*/
const styles = StyleSheet.create({

  /*
    🔹 CONTAINER
  */
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  /*
    🔹 IMAGE STYLE
  */
  image: {
    width: "100%",
    height: 240,
    borderRadius: 16,
    marginBottom: 20,
  },

  /*
    🔹 KATEGORI TEXT
  */
  category: {
    color: "#22C55E",
    fontSize: 14,
    marginBottom: 6,
  },

  /*
    🔹 TITLE TEXT
  */
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E5E7EB",
    marginBottom: 10,
  },

  /*
    🔹 DESKRIPSI TEXT
  */
  desc: {
    color: "#CBD5F5",
    lineHeight: 24,
    fontSize: 15,
  },

  /*
    🔹 BUTTON KEMBALI
  */
  backButton: {
    backgroundColor: "#22C55E",
    padding: 14,
    marginTop: 24,
    borderRadius: 12,
    alignItems: "center",
  },

  /*
    🔹 TEXT BUTTON
  */
  backText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

});