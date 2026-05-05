import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

import ProfileInfoCard from "../components/ProfileInfoCard";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>

      <Image
        source={{ uri: "https://picsum.photos/200" }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Outdoor Explorer</Text>
      <Text style={styles.email}>gearcamp.user@email.com</Text>

      <ProfileInfoCard label="Total Gear" value="12 Item" />
      <ProfileInfoCard label="Siap Pakai" value="8 Item" />
      <ProfileInfoCard label="Belum Dicek" value="4 Item" />

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.btnText}>Logout</Text>
      </TouchableOpacity>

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
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: "center",
    marginBottom: 10,
  },
  name: {
    color: "#E5E7EB",
    fontSize: 20,
    textAlign: "center",
  },
  email: {
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  logout: {
    backgroundColor: "#EF4444",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: {
    color: "#FFF",
    textAlign: "center",
  },
});