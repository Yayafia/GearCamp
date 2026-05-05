import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

/*
  🔹 Import semua screen
*/
import HomeScreen from "../screens/HomeScreen";
import KatalogScreen from "../screens/KatalogScreen";
import DetailGearScreen from "../screens/DetailGearScreen";
import GearListScreen from "../screens/GearListScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator();

/*
  🔹 STACK NAVIGATION (Bab 5)
*/
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* 🔹 Home */}
      <Stack.Screen name="Home" component={HomeScreen} />

      {/* 🔹 Katalog */}
      <Stack.Screen name="Katalog" component={KatalogScreen} />

      {/* 🔹 Detail */}
      <Stack.Screen name="Detail" component={DetailGearScreen} />

      {/* 🔹 Gear Saya */}
      <Stack.Screen name="GearList" component={GearListScreen} />

      {/* 🔹 Profile */}
      <Stack.Screen name="Profile" component={ProfileScreen} />

    </Stack.Navigator>
  );
}