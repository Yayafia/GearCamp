import React from "react";
import { ScrollView, StyleSheet, Text, View, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell } from "lucide-react-native";
import { colors, fontType } from "./assets/theme";
import ListGear from "./src/components/ListGear";
import { useFonts } from "expo-font";

/*
  Halaman utama aplikasi GearCamp
  Menampilkan header + kategori + katalog gear outdoor
*/

export default function App() {
  const [loaded] = useFonts(fontType);

  // Tunggu font selesai load
  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white()} />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>GearCamp</Text>
        <Bell color={colors.black()} size={24} />
      </View>

      {/* KATEGORI */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Text style={styles.categoryActive}>Popular</Text>
          <Text style={styles.category}>Tenda</Text>
          <Text style={styles.category}>Tas</Text>
          <Text style={styles.category}>Sepatu</Text>
          <Text style={styles.category}>Aksesoris</Text>
        </ScrollView>
      </View>

      {/* LIST PRODUK */}
      <ListGear />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },

  header: {
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 52,
  },

  title: {
    fontSize: 22,
    fontFamily: "Pjs-Bold",
  },

  categoryContainer: {
    marginVertical: 12,
    paddingLeft: 24,
  },

  category: {
    marginRight: 16,
    fontSize: 14,
    color: colors.grey(),
  },

  categoryActive: {
    marginRight: 16,
    fontSize: 14,
    color: colors.green(),
    fontWeight: "bold",
  },
});