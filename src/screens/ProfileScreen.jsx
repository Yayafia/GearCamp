import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Image,
} from "react-native";

/*
  🔥 IMPORT IMAGE PICKER
  Digunakan untuk memilih foto dari galeri
*/
import * as ImagePicker from "expo-image-picker";

/*
  🔥 PROFILE SCREEN
  - Menampilkan username login
  - Menampilkan jumlah gear
  - Pengaturan akun
  - Upload foto dari galeri
*/

export default function ProfileScreen({ route, navigation }) {

  /*
    🔹 AMBIL USERNAME LOGIN
  */
  const initialUsername =
    route?.params?.username || "Guest";

  /*
    🔹 STATE USERNAME
  */
  const [username, setUsername] =
    useState(initialUsername);

  /*
    🔹 STATE MODAL
  */
  const [showModal, setShowModal] =
    useState(false);

  /*
    🔹 STATE EDIT USERNAME
  */
  const [editUsername, setEditUsername] =
    useState(username);

  /*
    🔹 STATE FOTO PROFILE
  */
  const [profileImage, setProfileImage] =
    useState(
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    );

  /*
    🔹 JUMLAH GEAR
  */
  const jumlahGear = 2;

  /*
    🔥 FUNCTION PILIH FOTO
    Membuka galeri HP
  */
  const pilihFoto = async () => {

    /*
      🔹 REQUEST PERMISSION
    */
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    /*
      🔹 JIKA DITOLAK
    */
    if (!permission.granted) {
      alert("Izin galeri ditolak");
      return;
    }

    /*
      🔹 BUKA GALERI
    */
    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,

        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });

    /*
      🔹 SET FOTO BARU
    */
    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* 🔹 FOTO PROFILE */}
      <View style={styles.profileSection}>

        <Image
          source={{ uri: profileImage }}
          style={styles.profileImage}
        />

        {/* 🔹 USERNAME */}
        <Text style={styles.name}>
          {username}
        </Text>

        {/* 🔹 DESKRIPSI */}
        <Text style={styles.desc}>
          Pecinta camping dan eksplorasi alam.
        </Text>

      </View>

      {/* 🔹 INFO GEAR */}
      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          🎒 Gear Saya
        </Text>

        <Text style={styles.cardText}>
          Total Gear Dicatat: {jumlahGear}
        </Text>

      </View>

      {/* 🔹 BUTTON PENGATURAN */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => setShowModal(true)}
      >
        <Text style={styles.menuText}>
          ⚙️ Pengaturan Akun
        </Text>
      </TouchableOpacity>

      {/* 🔹 BUTTON LOGOUT */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>

      {/* 🔥 MODAL */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
      >

        <View style={styles.modalOverlay}>

          <View style={styles.modalContainer}>

            {/* 🔹 TITLE */}
            <Text style={styles.modalTitle}>
              Pengaturan Akun
            </Text>

            {/* 🔹 INPUT USERNAME */}
            <TextInput
              value={editUsername}
              onChangeText={setEditUsername}
              placeholder="Username Baru"
              placeholderTextColor="#888"
              style={styles.input}
            />

            {/* 🔥 BUTTON PILIH FOTO */}
            <TouchableOpacity
              style={styles.photoButton}
              onPress={pilihFoto}
            >
              <Text style={styles.photoText}>
                Upload Foto Profile
              </Text>
            </TouchableOpacity>

            {/* 🔹 BUTTON SIMPAN */}
            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => {
                setUsername(editUsername);
                setShowModal(false);
              }}
            >
              <Text style={styles.saveText}>
                Simpan
              </Text>
            </TouchableOpacity>

            {/* 🔹 BUTTON TUTUP */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.closeText}>
                Tutup
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </Modal>

    </ScrollView>
  );
}

/*
  🔹 STYLE
*/
const styles = StyleSheet.create({

  /*
    🔹 CONTAINER
  */
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },

  /*
    🔹 PROFILE SECTION
  */
  profileSection: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30,
  },

  /*
    🔹 FOTO PROFILE
  */
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 14,
  },

  /*
    🔹 USERNAME
  */
  name: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  /*
    🔹 DESKRIPSI
  */
  desc: {
    color: "#CBD5F5",
    marginTop: 8,
  },

  /*
    🔹 CARD
  */
  card: {
    backgroundColor: "#1E293B",
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
  },

  /*
    🔹 TITLE CARD
  */
  cardTitle: {
    color: "#22C55E",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  /*
    🔹 TEXT CARD
  */
  cardText: {
    color: "#E5E7EB",
  },

  /*
    🔹 BUTTON MENU
  */
  menuButton: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
  },

  /*
    🔹 TEXT MENU
  */
  menuText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  /*
    🔹 BUTTON LOGOUT
  */
  logoutButton: {
    backgroundColor: "#EF4444",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  /*
    🔹 TEXT LOGOUT
  */
  logoutText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  /*
    🔹 MODAL OVERLAY
  */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    padding: 20,
  },

  /*
    🔹 CONTAINER MODAL
  */
  modalContainer: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 18,
  },

  /*
    🔹 TITLE MODAL
  */
  modalTitle: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  /*
    🔹 INPUT
  */
  input: {
    backgroundColor: "#0F172A",
    color: "#FFF",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },

  /*
    🔹 BUTTON FOTO
  */
  photoButton: {
    backgroundColor: "#38BDF8",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14,
  },

  /*
    🔹 TEXT FOTO
  */
  photoText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  /*
    🔹 BUTTON SIMPAN
  */
  saveButton: {
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  /*
    🔹 TEXT SIMPAN
  */
  saveText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  /*
    🔹 BUTTON CLOSE
  */
  closeButton: {
    backgroundColor: "#64748B",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  /*
    🔹 TEXT CLOSE
  */
  closeText: {
    color: "#FFF",
    fontWeight: "bold",
  },

});