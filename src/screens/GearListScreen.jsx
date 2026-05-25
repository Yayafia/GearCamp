/*
  🔥 IMPORT
  Menambahkan:
  - useEffect → menjalankan GET data otomatis
  - axios → koneksi REST API
*/

import { useEffect, useState } from "react";

import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

/*
  🔥 IMPORT SUPABASE
*/
/*
  🔥 IMPORT SUPABASE
*/
import { supabase } from "../libs/supabase";

import GearListCard from "../components/GearListCard";


export default function GearListScreen() {

  /*
    🔥 STATE DATA GEAR
  */
  const [gear, setGear] = useState([]);

  /*
    🔥 STATE FORM
  */
  const [showForm, setShowForm] = useState(false);

  const [namaBaru, setNamaBaru] = useState("");
  const [kategoriBaru, setKategoriBaru] = useState("");

  /*
    🔥 STATE EDIT
  */
  const [editId, setEditId] = useState(null);

  /*
  🔥 GET DATA (READ)
  Mengambil data dari Supabase
*/
const getGear = async () => {

  try {

    /*
      🔥 AMBIL DATA DARI SUPABASE
    */
    const { data, error } = await supabase
      .from("gear")
      .select("*");

    /*
      🔥 CEK ERROR
    */
    if (error) {
      console.log(error);
      return;
    }

    /*
      🔥 SIMPAN DATA KE STATE
    */
    setGear(data);

  } catch (error) {

    console.log(error);

  }
};

  /*
    🔥 useEffect
    Menjalankan GET otomatis saat screen dibuka
  */
  useEffect(() => {
    getGear();
  }, []);

  /*
    🔥 POST DATA (CREATE)
  */
  const tambahGear = async () => {

    /*
      🔥 VALIDASI
    */
    if (!namaBaru || !kategoriBaru) {
      Alert.alert("Error", "Data tidak boleh kosong");
      return;
    }

    try {

      /*
  🔥 TAMBAH DATA KE SUPABASE
*/
await supabase
  .from("gear")
  .insert([
    {
      nama: namaBaru,
      kategori: kategoriBaru,
      status: "Belum Dicek",
    },
  ]);

      /*
        🔥 REFRESH DATA
      */
      getGear();

      /*
        🔥 RESET FORM
      */
      setNamaBaru("");
      setKategoriBaru("");
      setShowForm(false);

    } catch (error) {
      console.log(error);
    }
  };

  /*
    🔥 DELETE DATA
  */
  const hapusGear = async (id) => {

    try {

      /*
  🔥 HAPUS DATA SUPABASE
*/
await supabase
  .from("gear")
  .delete()
  .eq("id", id);

      /*
        🔥 REFRESH DATA
      */
      getGear();

    } catch (error) {
      console.log(error);
    }
  };

  /*
    🔥 PUT DATA (UPDATE)
  */
  const editGear = async (id) => {

    try {

      /*
  🔥 UPDATE DATA SUPABASE
*/
await supabase
  .from("gear")
  .update({
    nama: namaBaru,
    kategori: kategoriBaru,
  })
  .eq("id", id);

      /*
        🔥 REFRESH DATA
      */
      getGear();

      /*
        🔥 RESET
      */
      setNamaBaru("");
      setKategoriBaru("");

      setEditId(null);
      setShowForm(false);

    } catch (error) {
      console.log(error);
    }
  };

  /*
    🔥 FIX STATUS DROPDOWN
    Mengubah status gear di MockAPI
  */
  const ubahStatus = async (id, statusBaru) => {

    try {

      /*
  🔥 UPDATE STATUS SUPABASE
*/
await supabase
  .from("gear")
  .update({
    status: statusBaru,
  })
  .eq("id", id);

      /*
        🔥 REFRESH DATA
      */
      getGear();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      {/* 🔹 TITLE */}
      <Text style={styles.title}>
        🎒 Gear Saya
      </Text>

      {/* 🔥 FORM */}
      {showForm && (
        <View style={{ marginBottom: 20 }}>

          {/* 🔹 INPUT NAMA */}
          <TextInput
            placeholder="Nama Gear"
            placeholderTextColor="#888"
            value={namaBaru}
            onChangeText={setNamaBaru}
            style={styles.input}
          />

          {/* 🔹 INPUT KATEGORI */}
          <TextInput
            placeholder="Kategori"
            placeholderTextColor="#888"
            value={kategoriBaru}
            onChangeText={setKategoriBaru}
            style={styles.input}
          />

          {/* 🔥 BUTTON SIMPAN / UPDATE */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => {

              /*
                🔥 CEK EDIT / TAMBAH
              */
              if (editId) {
                editGear(editId);
              } else {
                tambahGear();
              }
            }}
          >
            <Text style={styles.saveText}>

              {editId ? "Update Gear" : "Simpan Gear"}

            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 🔥 LIST DATA */}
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

              /*
                🔥 ISI FORM
              */
              setNamaBaru(item.nama);
              setKategoriBaru(item.kategori);

              /*
                🔥 SET EDIT MODE
              */
              setEditId(item.id);

              /*
                🔥 TAMPILKAN FORM
              */
              setShowForm(true);
            }}

            /*
              🔥 FIX STATUS DROPDOWN
            */
            onStatusChange={ubahStatus}

          />
        )}
      />

      {/* 🔥 BUTTON TAMBAH */}
      <TouchableOpacity
        style={styles.fab}

        onPress={() => {

          /*
            🔥 RESET FORM
          */
          setEditId(null);

          setNamaBaru("");
          setKategoriBaru("");

          setShowForm(true);
        }}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>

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
    marginBottom: 16,
  },

  /*
    🔥 INPUT
  */
  input: {
    backgroundColor: "#1E293B",
    color: "#FFF",
    marginBottom: 10,
    padding: 10,
    borderRadius: 8,
  },

  /*
    🔥 BUTTON SIMPAN
  */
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

  /*
    🔥 FLOAT BUTTON
  */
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