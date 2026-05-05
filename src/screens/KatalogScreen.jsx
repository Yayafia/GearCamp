import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";

import GearCard from "../components/GearCard";

/*
  🔥 PENJELASAN:
  Screen ini menampilkan daftar katalog gear camping.
  Terdapat fitur:
  - Filter kategori
  - Navigasi ke halaman detail
  - Animasi fade saat item muncul
*/

export default function KatalogScreen({ navigation, route }) {

  /*
    🔹 AMBIL PARAM DARI HOME
    Jika user klik kategori di Home,
    maka kategori langsung difilter di sini
    Default = "Semua"
  */
  const initialCategory = route?.params?.category || "Semua";

  /*
    🔹 STATE FILTER
    Menyimpan kategori yang sedang dipilih
  */
  const [selectedCategory, setSelectedCategory] =
    useState(initialCategory);

  /*
    🔥 FIX PENTING:
    Jika user klik kategori lagi dari Home,
    maka filter akan otomatis update
  */
  useEffect(() => {
    if (route?.params?.category) {
      setSelectedCategory(route.params.category);
    }
  }, [route?.params?.category]);

  /*
    🔹 ANIMASI
    fadeAnim digunakan untuk efek muncul (fade in)
  */
  const fadeAnim = useRef(new Animated.Value(0)).current;

  /*
    🔹 TRIGGER ANIMASI
    Saat screen pertama kali dibuka
  */
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1, // dari 0 → 1
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  /*
    🔹 DATA KATALOG
    Berisi daftar gear camping
  */
  const katalogGear = [
    {
      title: "Tenda Dome 2P",
      kategori: "Tenda",
      desc: "Tenda ringan untuk 2 orang.",
      img: "https://picsum.photos/400/300?10",
    },
    {
      title: "Sleeping Bag Arctic",
      kategori: "Sleeping",
      desc: "Tetap hangat saat malam.",
      img: "https://picsum.photos/400/300?12",
    },
    {
      title: "Kompor Portable",
      kategori: "Masak",
      desc: "Kompor kecil praktis untuk camping.",
      img: "https://picsum.photos/400/300?20",
    },
    {
      title: "Lampu Camping LED",
      kategori: "Pencahayaan",
      desc: "Lampu terang hemat energi.",
      img: "https://picsum.photos/400/300?21",
    },
    {
      title: "Kursi Lipat",
      kategori: "Furniture",
      desc: "Nyaman untuk duduk santai.",
      img: "https://picsum.photos/400/300?22",
    },
    {
      title: "Tas Aksesoris",
      kategori: "Aksesoris",
      desc: "Menyimpan perlengkapan kecil.",
      img: "https://picsum.photos/400/300?23",
    },
  ];

  /*
    🔹 LOGIC FILTER
    Jika pilih "Semua" → tampil semua data
    Jika pilih kategori tertentu → filter sesuai kategori
  */
  const filteredGear =
    selectedCategory === "Semua"
      ? katalogGear
      : katalogGear.filter(
          (item) => item.kategori === selectedCategory
        );

  /*
    🔹 LIST KATEGORI FILTER
    Harus sama dengan kategori di Home
  */
  const kategoriFilter = [
    "Semua",
    "Tenda",
    "Sleeping",
    "Masak",
    "Pencahayaan",
    "Furniture",
    "Aksesoris",
  ];

  return (
    <View style={styles.container}>

      {/* 🔹 JUDUL HALAMAN */}
      <Text style={styles.title}>Katalog Gear</Text>

      {/* 🔹 FILTER KATEGORI */}
      {/*
        Scroll horizontal berisi tombol kategori
      */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {kategoriFilter.map((kategori, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.filterBtn,
              selectedCategory === kategori &&
                styles.activeFilterBtn,
            ]}
            onPress={() => setSelectedCategory(kategori)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === kategori &&
                  styles.activeFilterText,
              ]}
            >
              {kategori}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 🔹 LIST GEAR */}
      {/*
        Menampilkan data yang sudah difilter
        Setiap item dibungkus Animated.View
        agar muncul dengan efek fade
      */}
      <ScrollView>
        {filteredGear.map((item, index) => (
          <Animated.View
            key={index}
            style={{ opacity: fadeAnim }}
          >
            <GearCard
              item={item}
              onPress={() =>
                navigation.navigate("DetailGear", item)
              }
            />
          </Animated.View>
        ))}
      </ScrollView>

    </View>
  );
}

/*
  🔹 STYLE
  Digunakan untuk tampilan UI
*/

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },

  /* 🔹 JUDUL */
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#E5E7EB",
    marginBottom: 10,
  },

  /* 🔹 BUTTON FILTER */
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 12,
    alignSelf: "flex-start",
  },

  /* 🔹 FILTER AKTIF */
  activeFilterBtn: {
    backgroundColor: "#22C55E",
  },

  /* 🔹 TEXT FILTER */
  filterText: {
    color: "#CBD5F5",
  },

  /* 🔹 TEXT AKTIF */
  activeFilterText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});