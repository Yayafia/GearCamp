import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

/*
  Component reusable card katalog gear
*/
export default function GearCard({ item }) {
  return (
    <View style={styles.card}>
      {/* Gambar gear */}
      <Image source={{ uri: item.img }} style={styles.image} />

      <View style={styles.cardContent}>
        {/* Label kategori */}
        <Text style={styles.category}>{item.kategori}</Text>

        {/* Nama gear */}
        <Text style={styles.cardTitle}>{item.title}</Text>

        {/* Deskripsi gear */}
        <Text style={styles.desc}>{item.desc}</Text>
      </View>
    </View>
  );
}

/*
  Styling card katalog
*/
const styles = StyleSheet.create({
  card:{
    backgroundColor:"#1E293B",
    borderRadius:14,
    marginBottom:16,
    overflow:"hidden",
  },

  image:{
    width:"100%",
    height:160,
  },

  cardContent:{
    padding:14,
  },

  category:{
    color:"#22C55E",
    fontSize:12,
    marginBottom:4,
  },

  cardTitle:{
    fontSize:18,
    fontWeight:"bold",
    color:"#E5E7EB",
  },

  desc:{
    color:"#CBD5F5",
  },
});