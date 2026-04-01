import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

/* ✅ IMPORT ICON NAVBAR */
import { Home, Menu, Backpack, User } from "lucide-react-native";

/*
=================================
GEARCAMP - GEAR SAYA
Personal Gear Inventory
CRUD LIST
=================================
*/

export default function GearList() {
  const router = useRouter();

  /* ===============================
     DATA GEAR (STATE CRUD)
  =============================== */
  const [gear, setGear] = useState([
    {
      id: "1",
      nama: "Tenda Dome",
      kategori: "Shelter",
      status: "Siap",
    },
    {
      id: "2",
      nama: "Sleeping Bag",
      kategori: "Sleeping System",
      status: "Belum Dicek",
    },
  ]);

  /* ===============================
     DELETE GEAR
  =============================== */
  const hapusGear = (id: string) => {
    setGear(gear.filter((item) => item.id !== id));
  };

  /* ===============================
     CARD ITEM
  =============================== */
  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.nama}>{item.nama}</Text>
      <Text style={styles.kategori}>{item.kategori}</Text>

      <Text
        style={[
          styles.status,
          item.status === "Siap"
            ? styles.ready
            : styles.notReady,
        ]}
      >
        {item.status === "Siap"
          ? "✅ Siap"
          : "⏳ Belum Dicek"}
      </Text>

      {/* ACTION BUTTON */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/gear/edit",
              params: {
                nama: item.nama,
                desc: item.kategori,
              },
            })
          }
        >
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => hapusGear(item.id)}
        >
          <Text style={styles.delete}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>🎒 Gear Saya</Text>
      <Text style={styles.subtitle}>
        Kelola perlengkapan camping pribadi
      </Text>

      {/* SUMMARY */}
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Total Gear : {gear.length}
        </Text>
      </View>

      {/* LIST DATA */}
      <FlatList
        data={gear}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}

        /* ✅ supaya list tidak ketutup navbar */
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* FLOATING ADD BUTTON */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/gear/add")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      {/* ===============================
         ✅ BOTTOM NAVBAR (DITAMBAHKAN)
      =============================== */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Home color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/katalog")}>
          <Menu color="#94A3B8" size={22} />
        </TouchableOpacity>

        {/* HALAMAN AKTIF */}
        <Backpack color="#22C55E" size={22} />

        <TouchableOpacity onPress={() => router.push("/profile")}>
          <User color="#94A3B8" size={22} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLE ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#E5E7EB",
  },

  subtitle: {
    color: "#94A3B8",
    marginBottom: 15,
  },

  summary: {
    backgroundColor: "#1E293B",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  summaryText: {
    color: "#E5E7EB",
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
  },

  nama: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  kategori: {
    color: "#94A3B8",
    marginTop: 4,
  },

  status: {
    marginTop: 8,
    fontWeight: "bold",
  },

  ready: {
    color: "#22C55E",
  },

  notReady: {
    color: "#F59E0B",
  },

  actionRow: {
    flexDirection: "row",
    marginTop: 10,
    gap: 20,
  },

  edit: {
    color: "#38BDF8",
    fontWeight: "bold",
  },

  delete: {
    color: "#EF4444",
    fontWeight: "bold",
  },

  /* FLOAT BUTTON */
  fab: {
    position: "absolute",
    right: 20,
    bottom: 90, // ✅ dinaikkan agar tidak tabrakan navbar
    backgroundColor: "#22C55E",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  fabText: {
    fontSize: 28,
    color: "#FFF",
  },

  /* ✅ NAVBAR STYLE */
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