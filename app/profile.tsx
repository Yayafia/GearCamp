import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Home, Menu, Backpack, User } from "lucide-react-native";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.profileContainer}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300" }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Outdoor Explorer</Text>
        <Text style={styles.email}>gearcamp.user@email.com</Text>
      </View>

      {/* NAVBAR */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Home color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/katalog")}>
          <Menu color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/gear/listgearsaya")}
        >
          <Backpack color="#94A3B8" size={22} />
        </TouchableOpacity>

        {/* aktif */}
        <User color="#22C55E" size={22} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020617" },

  profileContainer: { alignItems: "center", marginTop: 30 },

  avatar: { width: 110, height: 110, borderRadius: 60 },

  name: { fontSize: 22, fontWeight: "bold", color: "#E5E7EB" },

  email: { color: "#94A3B8" },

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