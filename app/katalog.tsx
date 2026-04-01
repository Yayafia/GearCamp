import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
} from "react-native";

/*
  SafeAreaView digunakan agar tampilan aman dari notch.
  useRouter dipakai untuk navigasi antar halaman expo-router.
  Icon lucide-react-native digunakan sebagai navbar icon.
*/
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Home, Menu, Backpack, User } from "lucide-react-native";

/*
=================================
GEARCAMP - KATALOG
Halaman menampilkan daftar gear
=================================
*/

export default function KatalogScreen() {

  /*
    Router digunakan untuk berpindah halaman
    melalui navbar tanpa reload aplikasi.
  */
  const router = useRouter();

  /*
    Data katalog gear disimpan dalam array object.
    Setiap item berisi judul, kategori, deskripsi,
    dan gambar yang akan dirender secara dinamis.
  */
  const katalogGear = [
    {
      title: "Tenda Dome 2P",
      kategori: "Shelter",
      desc: "Tenda ringan untuk 2 orang, cocok camping pemula.",
      img: "https://picsum.photos/400/300?10",
    },
    {
      title: "Carrier 60L",
      kategori: "Backpack",
      desc: "Tas gunung kapasitas besar untuk perjalanan 3 hari.",
      img: "https://picsum.photos/400/300?11",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* 
        ScrollView digunakan agar katalog dapat discroll.
        Indicator scroll disembunyikan agar tampilan clean.
      */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Katalog Gear</Text>

        {/* 
          Data katalog dirender menggunakan map()
          sehingga mudah ditambah tanpa mengubah layout.
        */}
        {katalogGear.map((item, index) => (
          <View key={index} style={styles.card}>

            {/* Gambar produk */}
            <Image source={{ uri: item.img }} style={styles.image} />

            {/* Informasi gear */}
            <View style={styles.cardContent}>
              <Text style={styles.category}>{item.kategori}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.desc}>{item.desc}</Text>
            </View>

          </View>
        ))}

        {/* Spacer agar tidak tertutup navbar */}
        <View style={{ height: 90 }} />
      </ScrollView>

      {/* 
        Navbar fixed di bagian bawah.
        Icon aktif diberi warna hijau sebagai indikator halaman aktif.
      */}
      <View style={styles.navbar}>

        <TouchableOpacity onPress={() => router.push("/")}>
          <Home color="#94A3B8" size={22} />
        </TouchableOpacity>

        {/* Halaman aktif */}
        <Menu color="#22C55E" size={22} />

        <TouchableOpacity
          onPress={() => router.push("/gear/listgearsaya")}
        >
          <Backpack color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/profile")}>
          <User color="#94A3B8" size={22} />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

/*
  StyleSheet digunakan untuk memisahkan styling
  dari logika komponen serta meningkatkan performa rendering.
*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingHorizontal: 16,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E5E7EB",
    marginTop: 10,
  },

  /* Card katalog */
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

  /* Navbar fixed bawah */
  navbar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#111827",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
  },
});