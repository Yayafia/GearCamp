import React from "react";
import { View, Text, StyleSheet } from "react-native";

/*
  Component reusable card informasi profile
*/
export default function ProfileInfoCard({ label, value }) {
  return (
    <View style={styles.card}>
      {/* Label informasi */}
      <Text style={styles.label}>{label}</Text>

      {/* Value informasi */}
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

/*
  Styling card profile
*/
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    width: "100%",
  },

  label: {
    color: "#94A3B8",
    fontSize: 12,
  },

  value: {
    color: "#E5E7EB",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
  },
});