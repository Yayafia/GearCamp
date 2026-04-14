import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

/*
  CHILD COMPONENT CategoryItem
  Menerima props item dan onPress dari parent (index.tsx)
*/
export default function CategoryItem({ item, onPress }) {
  return (
    <TouchableOpacity
      style={styles.circleCategory}
      onPress={onPress}
    >
      {/* Icon kategori camping */}
      <Text style={styles.circleIcon}>
        {item.icon}
      </Text>

      {/* Nama kategori */}
      <Text style={styles.circleText}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

/*
  Styling component CategoryItem
*/
const styles = StyleSheet.create({
  circleCategory: {
    alignItems: "center",
    marginRight: 16,
  },

  circleIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#1F2937",
    textAlign: "center",
    lineHeight: 70,
    fontSize: 28,
  },

  circleText: {
    color: "#E5E7EB",
    marginTop: 6,
    fontSize: 12,
  },
});