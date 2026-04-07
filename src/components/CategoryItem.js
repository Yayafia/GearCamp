import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

// 🔹 CHILD COMPONENT
// menerima props dari parent (index.tsx)
export default function CategoryItem({ item, onPress }) {
  return (
    <TouchableOpacity
      style={styles.circleCategory}
      onPress={onPress} // 🔹 menjalankan function dari parent
    >
      {/* 🔹 data icon dari props */}
      <Text style={styles.circleIcon}>
        {item.icon}
      </Text>

      {/* 🔹 data title dari props */}
      <Text style={styles.circleText}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
}

/* Style khusus component */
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