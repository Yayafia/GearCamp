import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from "react-native";

import GearListCard from "../components/GearListCard";

export default function GearListScreen() {

  /*
    🔥 DATA GEAR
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
    🔥 STATE FORM TAMBAH
  */
  const [showForm, setShowForm] = useState(false);

  const [namaBaru, setNamaBaru] = useState("");
  const [kategoriBaru, setKategoriBaru] = useState("");

  /*
    🔥 STATE EDIT
  */
  const [editId, setEditId] = useState(null);

  /*
    🔥 TAMBAH DATA
  */
  const tambahGear = () => {

    if (!namaBaru || !kategoriBaru) {
      alert("Isi semua data");
      return;
    }

    setGear([
      ...gear,
      {
        id: Date.now().toString(),
        nama: namaBaru,
        kategori: kategoriBaru,
        status: "Belum Dicek",
      },
    ]);

    setNamaBaru("");
    setKategoriBaru("");
    setShowForm(false);
  };

  /*
    🔥 HAPUS DATA
  */
  const hapusGear = (id) => {
    setGear(gear.filter((item) => item.id !== id));
  };

  /*
    🔥 UBAH STATUS
  */
  const ubahStatus = (id, statusBaru) => {
    setGear(
      gear.map((item) =>
        item.id === id
          ? { ...item, status: statusBaru }
          : item
      )
    );
  };

  /*
    🔥 EDIT DATA
  */
  const editGear = () => {

    setGear(
      gear.map((item) =>
        item.id === editId
          ? {
              ...item,
              nama: namaBaru,
              kategori: kategoriBaru,
            }
          : item
      )
    );

    setEditId(null);
    setNamaBaru("");
    setKategoriBaru("");
    setShowForm(false);
  };

  return (
    <View style={styles.container}>

      {/* 🔥 TITLE */}
      <Text style={styles.title}>🎒 Gear Saya</Text>

      {/* 🔥 FORM INPUT */}
      {showForm && (
        <View style={styles.formContainer}>

          {/* 🔥 INPUT NAMA */}
          <TextInput
            placeholder="Nama Gear"
            placeholderTextColor="#94A3B8"
            value={namaBaru}
            onChangeText={setNamaBaru}
            style={styles.input}
          />

          {/* 🔥 INPUT KATEGORI */}
          <TextInput
            placeholder="Kategori Gear"
            placeholderTextColor="#94A3B8"
            value={kategoriBaru}
            onChangeText={setKategoriBaru}
            style={styles.input}
          />

          {/* 🔥 BUTTON SIMPAN */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => {
              if (editId) {
                editGear();
              } else {
                tambahGear();
              }
            }}
          >
            <Text style={styles.saveText}>
              {editId ? "Update Gear" : "Tambah Gear"}
            </Text>
          </TouchableOpacity>

        </View>
      )}

      {/* 🔥 LIST GEAR */}
      <FlatList
        data={gear}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GearListCard
            item={item}

            /*
              🔥 DELETE
            */
            onDelete={() => hapusGear(item.id)}

            /*
              🔥 EDIT
            */
            onEdit={() => {
              setShowForm(true);
              setEditId(item.id);
              setNamaBaru(item.nama);
              setKategoriBaru(item.kategori);
            }}

            /*
              🔥 STATUS
            */
            onStatusChange={ubahStatus}
          />
        )}
      />

      {/* 🔥 BUTTON TAMBAH */}
      {!showForm && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => {
            setShowForm(true);
            setEditId(null);
          }}
        >
          <Text style={styles.fabText}>＋</Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

/*
  🔥 STYLE
*/
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  title: {
    fontSize: 24,
    color: "#E5E7EB",
    marginBottom: 20,
    fontWeight: "bold",
  },

  formContainer: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#0F172A",
    color: "#FFF",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  saveButton: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  saveText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#22C55E",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  fabText: {
    color: "#FFF",
    fontSize: 28,
  },

});