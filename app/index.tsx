import React, { useState } from "react"; // useState = penerapan STATE
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Home, Menu, Backpack, User } from "lucide-react-native";

// 🔹 Import DATA & CHILD COMPONENT (Props akan dikirim ke sini)
import { kategoriCamping } from "../src/data/categories";
import CategoryItem from "../src/components/CategoryItem";

export default function HomeScreen() {

  const router = useRouter();

  // 🔹 STATE utama (Parent Component)
  // menyimpan kategori yang dipilih user
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  /*
    Data rekomendasi (static data)
    tidak terkait state & props
  */
  const rekomendasiGear = [
    { title: "Carrier 60L", desc: "Ideal untuk camping 2–3 hari." },
    { title: "Tenda Dome 2P", desc: "Ringan dan mudah dipasang." },
    { title: "Sleeping Bag", desc: "Menjaga suhu tetap hangat." },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* 🔹 Header aplikasi */}
        <View style={styles.header}>
          <Text style={styles.title}>GearCamp</Text>
          <Text style={styles.subtitle}>
            Katalog Perlengkapan Outdoor
          </Text>
        </View>

        {/* 🔹 Hero Image */}
        <Image
          source={{
            uri:
              "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
          }}
          style={styles.heroImage}
        />

        {/* 🔹 Navigasi ke halaman CRUD */}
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

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {kategoriCamping.map((item, index) => (
              <CategoryItem
                key={index}
                item={item} 
                // 🔹 PROPS FUNCTION:
                // child mengirim event → parent update STATE
                onPress={() => setSelectedCategory(item.title)}
              />
            ))}
          </ScrollView>
        </View>

        {/* ================= REKOMENDASI ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Rekomendasi Gear</Text>

          {rekomendasiGear.map((gear, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.cardTitle}>{gear.title}</Text>
              <Text style={styles.cardDesc}>{gear.desc}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* 🔹 Bottom Navigation */}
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

/* 🔹 Style hanya untuk tampilan UI */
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