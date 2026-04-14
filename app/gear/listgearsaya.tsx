import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";

import { useRouter } from "expo-router";
import {
  Home,
  Menu,
  Backpack,
  User,
} from "lucide-react-native";

/*
  Import reusable component card gear
  untuk menampilkan daftar gear user
*/
import GearListCard from "../../src/components/GearListCard";

export default function GearList() {
  const router = useRouter();

  /*
    STATE daftar gear user
    Menyimpan data perlengkapan camping milik user
  */
  const [gear, setGear] = useState([
    {
      id: "1",
      nama: "Tenda Dome",
      kategori: "Tenda",
      status: "Siap",
    },
    {
      id: "2",
      nama: "Sleeping Bag",
      kategori: "Sleeping",
      status: "Belum Dicek",
    },
  ]);

  /*
    Function DELETE gear
    Menghapus item berdasarkan id
  */
  const hapusGear = (id: string) => {
    setGear(gear.filter((item) => item.id !== id));
  };

  /*
    Function UPDATE STATUS gear
    Mengubah status dropdown gear
  */
  const ubahStatus = (id: string, statusBaru: string) => {
    setGear(
      gear.map((item) =>
        item.id === id
          ? { ...item, status: statusBaru }
          : item
      )
    );
  };

  return (
    <View style={styles.container}>

      {/* ================= HEADER SCREEN ================= */}
      <Text style={styles.title}>🎒 Gear Saya</Text>
      <Text style={styles.subtitle}>
        Kelola perlengkapan camping pribadi
      </Text>

      {/* ================= SUMMARY CARD ================= */}
      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Total Gear : {gear.length}
        </Text>
      </View>

      {/* ================= LIST DATA GEAR ================= */}
      <FlatList
        data={gear}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GearListCard
            item={item}

            /* Tombol hapus */
            onDelete={() => hapusGear(item.id)}

            /* Tombol edit */
            onEdit={() =>
              router.push({
                pathname: "/gear/edit",
                params: {
                  nama: item.nama,
                  kategori: item.kategori,
                },
              })
            }

            /* Dropdown status */
            onStatusChange={ubahStatus}
          />
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* ================= FLOATING ACTION BUTTON ================= */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/gear/add")}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      {/* ================= BOTTOM NAVIGATION ================= */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Home color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/katalog")}>
          <Menu color="#94A3B8" size={22} />
        </TouchableOpacity>

        {/* Halaman aktif */}
        <Backpack color="#22C55E" size={22} />

        <TouchableOpacity onPress={() => router.push("/profile")}>
          <User color="#94A3B8" size={22} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/*
  ================= STYLE SHEET =================
*/
const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#020617",
    padding:20,
  },

  /*
    Judul halaman
  */
  title:{
    fontSize:26,
    fontWeight:"bold",
    color:"#E5E7EB",
  },

  /*
    Subtitle halaman
  */
  subtitle:{
    color:"#94A3B8",
    marginBottom:15,
  },

  /*
    Card ringkasan total gear
  */
  summary:{
    backgroundColor:"#1E293B",
    padding:12,
    borderRadius:10,
    marginBottom:15,
  },

  summaryText:{
    color:"#E5E7EB",
  },

  /*
    Floating button tambah gear
  */
  fab:{
    position:"absolute",
    right:20,
    bottom:90,
    backgroundColor:"#22C55E",
    width:60,
    height:60,
    borderRadius:30,
    justifyContent:"center",
    alignItems:"center",
  },

  fabText:{
    fontSize:28,
    color:"#FFF",
  },

  /*
    Bottom navbar
  */
  navbar:{
    position:"absolute",
    bottom:0,
    width:"100%",
    backgroundColor:"#111827",
    flexDirection:"row",
    justifyContent:"space-around",
    paddingVertical:12,
  },
});