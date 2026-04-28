import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  Home,
  Menu,
  Backpack,
  User,
} from "lucide-react-native";

import GearCard from "../src/components/GearCard";

/*
  Halaman katalog gear
  Mendukung filter kategori
  dan stack navigation ke detail
*/
export default function KatalogScreen() {
  const router = useRouter();

  /*
    Ambil kategori dari halaman Home
  */
  const params = useLocalSearchParams();

  const [selectedCategory, setSelectedCategory] =
    useState(
      params.category || "Semua"
    );

  /*
    Data katalog gear camping
  */
  const katalogGear = [
    {
      title: "Tenda Dome 2P",
      kategori: "Tenda",
      desc: "Tenda ringan untuk 2 orang.",
      img: "https://picsum.photos/400/300?10",
    },
    {
      title: "Carrier 60L",
      kategori: "Carrier",
      desc: "Tas gunung kapasitas besar.",
      img: "https://picsum.photos/400/300?11",
    },
    {
      title: "Sleeping Bag Arctic",
      kategori: "Sleeping",
      desc: "Tetap hangat saat malam.",
      img: "https://picsum.photos/400/300?12",
    },
    {
      title: "Portable Stove",
      kategori: "Cooking",
      desc: "Kompor portable outdoor.",
      img: "https://picsum.photos/400/300?13",
    },
  ];

  /*
    Filter data berdasarkan kategori
  */
  const filteredGear =
    selectedCategory === "Semua"
      ? katalogGear
      : katalogGear.filter(
          (item) =>
            item.kategori === selectedCategory
        );

  const kategoriFilter = [
    "Semua",
    "Tenda",
    "Carrier",
    "Sleeping",
    "Cooking",
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Judul halaman */}
        <Text style={styles.title}>
          Katalog Gear
        </Text>

        {/* Filter kategori */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {kategoriFilter.map((kategori, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.filterBtn,
                selectedCategory === kategori &&
                  styles.activeFilterBtn,
              ]}
              onPress={() =>
                setSelectedCategory(kategori)
              }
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

        {/* Render card gear */}
        {filteredGear.map((item, index) => (
          <GearCard
            key={index}
            item={item}
          />
        ))}

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.navbar}>
        <TouchableOpacity
          onPress={() => router.push("/")}
        >
          <Home color="#94A3B8" size={22} />
        </TouchableOpacity>

        {/* Halaman aktif */}
        <Menu color="#22C55E" size={22} />

        <TouchableOpacity
          onPress={() =>
            router.push("/gear/listgearsaya")
          }
        >
          <Backpack color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/profile")}
        >
          <User color="#94A3B8" size={22} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* Styling halaman katalog */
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
    marginBottom: 14,
  },

  /*
    Button filter kategori
  */
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#1E293B",
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 16,
  },

  activeFilterBtn: {
    backgroundColor: "#22C55E",
  },

  filterText: {
    color: "#CBD5F5",
  },

  activeFilterText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  /*
    Bottom navbar
  */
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