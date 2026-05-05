import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal, // 🔥 tambahan
} from "react-native";

import GearListCard from "../components/GearListCard";

export default function GearListScreen() {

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
    🔥 STATE MODAL (GANTI showForm)
  */
  const [modalVisible, setModalVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedGear, setSelectedGear] = useState(null);
  const [namaBaru, setNamaBaru] = useState("");
  const [kategoriBaru, setKategoriBaru] = useState("");

  /*
    🔥 DELETE
  */
  const hapusGear = (id) => {
    setGear(gear.filter((item) => item.id !== id));
  };

  /*
    🔥 UPDATE STATUS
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
    🔥 SAVE (TAMBAH + EDIT)
  */
  const handleSave = () => {
    if (isEdit) {
      const updated = gear.map((g) =>
        g.id === selectedGear.id
          ? { ...g, nama: namaBaru, kategori: kategoriBaru }
          : g
      );
      setGear(updated);
    } else {
      setGear([
        ...gear,
        {
          id: Date.now().toString(),
          nama: namaBaru,
          kategori: kategoriBaru,
          status: "Belum Dicek",
        },
      ]);
    }

    setModalVisible(false);
    setNamaBaru("");
    setKategoriBaru("");
    setIsEdit(false);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>🎒 Gear Saya</Text>

      {/* 🔹 LIST */}
      <FlatList
        data={gear}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GearListCard
            item={item}
            onDelete={() => hapusGear(item.id)}

            // 🔥 FIX EDIT (GANTI ALERT)
            onEdit={() => {
              setIsEdit(true);
              setSelectedGear(item);
              setNamaBaru(item.nama);
              setKategoriBaru(item.kategori);
              setModalVisible(true);
            }}

            onStatusChange={ubahStatus}
          />
        )}
      />

      {/* 🔥 FAB (+) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setIsEdit(false);
          setNamaBaru("");
          setKategoriBaru("");
          setModalVisible(true);
        }}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

      {/* 🔥 MODAL POPUP */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>
              {isEdit ? "Edit Gear" : "Tambah Gear"}
            </Text>

            <TextInput
              placeholder="Nama Gear"
              placeholderTextColor="#888"
              value={namaBaru}
              onChangeText={setNamaBaru}
              style={styles.input}
            />

            <TextInput
              placeholder="Kategori"
              placeholderTextColor="#888"
              value={kategoriBaru}
              onChangeText={setKategoriBaru}
              style={styles.input}
            />

            <TouchableOpacity style={styles.btnSimpan} onPress={handleSave}>
              <Text style={styles.textSimpan}>Simpan</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={{ color: "red", marginTop: 10, textAlign: "center" }}>
                Batal
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
}

/* 🔹 STYLE */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  title: {
    fontSize: 24,
    color: "#E5E7EB",
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#1E293B",
    color: "#FFF",
    marginBottom: 10,
    padding: 10,
    borderRadius: 8,
  },

  btnSimpan: {
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  textSimpan: {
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

  // 🔥 STYLE MODAL
  modalBg: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalBox: {
    backgroundColor: "#020617",
    margin: 20,
    borderRadius: 10,
    padding: 20,
  },

  modalTitle: {
    color: "#FFF",
    fontSize: 18,
    marginBottom: 10,
  },
});