import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Home, Menu, Backpack, User } from "lucide-react-native";

// 🔹 import screen (tetap)
import HomeScreen from "./src/screens/HomeScreen";
import KatalogScreen from "./src/screens/KatalogScreen";
import GearListScreen from "./src/screens/GearListScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import DetailGearScreen from "./src/screens/DetailGearScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/*
  🔹 STACK untuk katalog + detail
  - Tidak diubah
*/
function KatalogStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* 🔥 HALAMAN KATALOG */}
      <Stack.Screen name="KatalogMain" component={KatalogScreen} />

      {/* 🔥 HALAMAN DETAIL */}
      <Stack.Screen name="DetailGear" component={DetailGearScreen} />

    </Stack.Navigator>
  );
}

/*
  🔹 TAB NAVIGATION (NAVBAR TETAP)
  - HANYA FIX di bagian Katalog
*/
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#111827",
        },
      }}
    >
      {/* 🔹 TAB HOME (tidak diubah) */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Home color="#22C55E" />,
        }}
      />

      {/* 🔥 FIX UTAMA DI SINI */}
      <Tab.Screen
        name="Katalog"
        component={KatalogStack}
        options={{
          tabBarIcon: () => <Menu color="#22C55E" />,
        }}

        /*
          🔥 FIX:
          - Setiap klik tab Katalog
          - SELALU kembali ke KatalogMain
          - Tidak nyangkut di DetailGear
        */
        listeners={({ navigation }) => ({
          tabPress: () => {
            navigation.navigate("Katalog", {
              screen: "KatalogMain",
            });
          },
        })}
      />

      {/* 🔹 TAB GEAR (tidak diubah) */}
      <Tab.Screen
        name="Gear"
        component={GearListScreen}
        options={{
          tabBarIcon: () => <Backpack color="#22C55E" />,
        }}
      />

      {/* 🔹 TAB PROFILE (tidak diubah) */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <User color="#22C55E" />,
        }}
      />
    </Tab.Navigator>
  );
}

/*
  🔹 ROOT APP (tidak diubah)
*/
export default function App() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}