import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import KatalogScreen from "../screens/KatalogScreen";
import GearListScreen from "../screens/GearListScreen";
import ProfileScreen from "../screens/ProfileScreen";
import DetailGearScreen from "../screens/DetailGearScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* 🔹 HOME */}
        <Stack.Screen name="Home" component={HomeScreen} />

        {/* 🔹 KATALOG */}
        <Stack.Screen name="Katalog" component={KatalogScreen} />
        <Stack.Screen name="DetailGear" component={DetailGearScreen} />

        {/* 🔹 GEAR LIST */}
        <Stack.Screen name="GearList" component={GearListScreen} />

        {/* 🔹 PROFILE */}
        <Stack.Screen name="Profile" component={ProfileScreen} />

        {/* 🔥 INI YANG KAMU BELUM ADA */}
        <Stack.Screen name="DetailGear" component={DetailGearScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}