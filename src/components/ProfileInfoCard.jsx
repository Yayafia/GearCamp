import React from "react";
import { View, Text, StyleSheet } from "react-native";

/*
  🔹 CARD INFO PROFILE
*/

export default function ProfileInfoCard({ label, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  label: {
    color: "#94A3B8",
    fontSize: 12,
  },
  value: {
    color: "#E5E7EB",
    fontSize: 16,
    fontWeight: "bold",
  },
});