import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  StatusBar,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Home, Menu, Backpack, User } from "lucide-react-native";

import kategoriCamping from "../data/categories";
import CategoryItem from "../components/CategoryItem";

export default function HomeScreen() {
  const navigation = useNavigation();

  const [selectedCategory, setSelectedCategory] = useState(null);

  /*
    🔥 FIX 1:
    Ubah rekomendasi jadi PAKET CAMPING
  */
  const rekomendasiGear = [
    {
      title: "Paket Camping Pemula",
      desc: "Tenda + sleeping bag + matras. Cocok untuk 1–2 orang.",
    },
    {
      title: "Paket Camping Keluarga",
      desc: "Tenda besar + kursi lipat + lampu camping.",
    },
    {
      title: "Paket Masak Outdoor",
      desc: "Kompor portable + nesting + alat makan.",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerRow}>

  <View>
    <Text style={styles.title}>GearCamp</Text>

    <Text style={styles.subtitle}>
      Katalog Perlengkapan Outdoor
    </Text>
  </View>

  {/* 🔥 NOTIF */}
  <TouchableOpacity
    onPress={() =>
      Alert.alert(
        "Notifikasi Camp",
        "🏕️ Jangan lupa cek perlengkapan camping sebelum berangkat!"
      )
    }
  >
    <Text style={{ fontSize: 24 }}>
      🔔
    </Text>
  </TouchableOpacity>

</View>

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
          }}
          style={styles.heroImage}
        />

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => navigation.navigate("Gear")}
        >
          <Text style={styles.mainButtonText}>
            Kelola Gear Saya
          </Text>
        </TouchableOpacity>

        {/* ================= KATEGORI ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Kategori Camping
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {kategoriCamping.map((item, index) => (
              <CategoryItem
                key={index}
                item={item}
                onPress={() => {
                  setSelectedCategory(item.title);

                  navigation.navigate("Katalog", {
                    screen: "KatalogMain",
                    params: {
                      category: item.title,
                    },
                  });
                }}
              />
            ))}
          </ScrollView>
        </View>

        {/* ================= REKOMENDASI ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Rekomendasi Gear
          </Text>

          {rekomendasiGear.map((gear, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}

              /*
                🔥 FIX 2:
                - arahkan ke DetailGear (nested navigator)
                - tambahkan img biar tidak null
              */
              onPress={() =>
                navigation.navigate("Katalog", {
                  screen: "DetailGear",
                  params: {
                    title: gear.title,
                    desc: gear.desc,
                    kategori: "Paket Camping",
                    img: "https://picsum.photos/400/300?random",
                  },
                })
              }
            >
              <Text style={styles.cardTitle}>
                {gear.title}
              </Text>
              <Text style={styles.cardDesc}>
                {gear.desc}
              </Text>
            </TouchableOpacity>
          ))}

        </View>

        <View style={{ height: 90 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* 🔹 STYLE (TIDAK DIUBAH) */
const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#020617",
    paddingHorizontal:16
  },

  header:{ marginVertical:10 },
  
  headerRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    marginVertical:10
  },

  title:{
    fontSize:32,
    fontWeight:"bold",
    color:"#E5E7EB"
  },

  subtitle:{ color:"#94A3B8" },

  heroImage:{
    width:"100%",
    height:200,
    borderRadius:16,
    marginVertical:12
  },

  mainButton:{
    backgroundColor:"#22C55E",
    padding:14,
    borderRadius:12,
    alignItems:"center"
  },

  mainButtonText:{
    color:"#FFF",
    fontWeight:"bold"
  },

  section:{ marginTop:16 },

  sectionTitle:{
    fontSize:22,
    fontWeight:"bold",
    color:"#E5E7EB",
    marginBottom:10
  },

  card:{
    backgroundColor:"#1E293B",
    borderRadius:14,
    padding:16,
    marginBottom:14
  },

  cardTitle:{
    color:"#E5E7EB",
    fontWeight:"bold",
    fontSize:18
  },

  cardDesc:{
    color:"#CBD5F5"
  },

  navbar:{
    position:"absolute",
    bottom:0,
    width:"100%",
    backgroundColor:"#111827",
    flexDirection:"row",
    justifyContent:"space-around",
    paddingVertical:12
  }
});