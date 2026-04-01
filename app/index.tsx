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
  Import SafeAreaView agar tampilan tidak tertutup notch/status bar.
  useRouter digunakan untuk navigasi antar halaman pada expo-router.
  Icon dari lucide-react-native dipakai sebagai navbar icon.
*/
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Home, Menu, Backpack, User } from "lucide-react-native";

/*
=================================
GEARCAMP - HOME SCREEN
Halaman utama aplikasi
=================================
*/

export default function HomeScreen() {

  /*
    Hook router digunakan untuk berpindah halaman
    tanpa reload aplikasi (client-side navigation).
  */
  const router = useRouter();

  /*
    Data kategori camping disimpan dalam array object.
    Data ini dirender secara dinamis menggunakan map()
    sehingga mudah ditambah tanpa mengubah UI utama.
  */
  const kategoriCamping = [
    { icon: "⛺", title: "Tenda" },
    { icon: "🛌", title: "Sleeping" },
    { icon: "🍳", title: "Cooking" },
    { icon: "🔦", title: "Lampu" },
    { icon: "🎒", title: "Carrier" },
    { icon: "🧊", title: "Matras" },
    { icon: "🧥", title: "Jaket Outdoor" },
  ];

  /*
    Data rekomendasi gear.
    Digunakan untuk membuat card rekomendasi secara otomatis.
  */
  const rekomendasiGear = [
    { title: "Carrier 60L", desc: "Ideal untuk camping 2–3 hari." },
    { title: "Tenda Dome 2P", desc: "Ringan dan mudah dipasang." },
    { title: "Sleeping Bag", desc: "Menjaga suhu tetap hangat." },
  ];

  return (
    <SafeAreaView style={styles.container}>

      {/* Mengatur warna teks status bar */}
      <StatusBar barStyle="light-content" />

      {/* 
        ScrollView memungkinkan halaman bisa discroll.
        Vertical indicator dimatikan agar UI lebih clean.
      */}
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* HEADER APLIKASI */}
        <View style={styles.header}>
          <Text style={styles.title}>GearCamp</Text>
          <Text style={styles.subtitle}>
            Katalog Perlengkapan Outdoor
          </Text>
        </View>

        {/* 
          Hero image sebagai banner visual aplikasi
          diambil dari URL online (Unsplash).
        */}
        <Image
          source={{
            uri:
              "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
          }}
          style={styles.heroImage}
        />

        {/* 
          Tombol navigasi cepat menuju halaman
          pengelolaan gear (CRUD).
        */}
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => router.push("/gear/listgearsaya")}
        >
          <Text style={styles.mainButtonText}>
            Kelola Gear Saya
          </Text>
        </TouchableOpacity>

        {/* ================= KATEGORI ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kategori Camping</Text>

          {/* 
            Scroll horizontal kategori.
            Data dirender otomatis menggunakan map().
          */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {kategoriCamping.map((item, index) => (
              <View key={index} style={styles.circleCategory}>
                <Text style={styles.circleIcon}>{item.icon}</Text>
                <Text style={styles.circleText}>{item.title}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ================= REKOMENDASI ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rekomendasi Gear</Text>

          {/* 
            Card rekomendasi dibuat dinamis dari array data.
          */}
          {rekomendasiGear.map((gear, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.cardTitle}>{gear.title}</Text>
              <Text style={styles.cardDesc}>{gear.desc}</Text>
            </View>
          ))}
        </View>

        {/* Spacer agar konten tidak tertutup navbar fixed */}
        <View style={{ height: 90 }} />
      </ScrollView>

      {/* 
        Navbar dibuat fixed menggunakan position:absolute
        sehingga tetap tampil di bawah layar.
        Setiap icon melakukan navigasi halaman berbeda.
      */}
      <View style={styles.navbar}>

        <TouchableOpacity onPress={() => router.push("/")}>
          <Home color="#22C55E" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/katalog")}>
          <Menu color="#94A3B8" size={22} />
        </TouchableOpacity>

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
  StyleSheet digunakan agar styling lebih optimal
  dan performa lebih baik dibanding inline style.
*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    paddingHorizontal: 16,
  },

  header: { marginVertical: 10 },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#E5E7EB",
  },

  subtitle: { color: "#94A3B8" },

  heroImage: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginVertical: 12,
  },

  /* Tombol utama navigasi CRUD */
  mainButton: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  mainButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  section: { marginTop: 16 },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E5E7EB",
    marginBottom: 10,
  },

  /* Style kategori berbentuk lingkaran */
  circleCategory: {
    alignItems: "center",
    marginRight: 16,
  },

  circleIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#1F2937",
    textAlign: "center",
    lineHeight: 70,
    fontSize: 28,
  },

  circleText: {
    color: "#E5E7EB",
    marginTop: 6,
    fontSize: 12,
  },

  /* Card rekomendasi */
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },

  cardTitle: {
    color: "#E5E7EB",
    fontWeight: "bold",
    fontSize: 18,
  },

  cardDesc: {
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