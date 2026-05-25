/*
  🔥 URL POLYFILL
  Wajib untuk Supabase
*/
import "react-native-url-polyfill/auto";
import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import { createBottomTabNavigator }
from "@react-navigation/bottom-tabs";

import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import {
  Home,
  Menu,
  Backpack,
  User,
} from "lucide-react-native";

/*
  🔹 IMPORT SCREEN
*/
import HomeScreen from "./src/screens/HomeScreen";
import KatalogScreen from "./src/screens/KatalogScreen";
import GearListScreen from "./src/screens/GearListScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import DetailGearScreen from "./src/screens/DetailGearScreen";

import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/*
  🔹 STACK KATALOG
*/
function KatalogStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      <Stack.Screen
        name="KatalogMain"
        component={KatalogScreen}
      />

      <Stack.Screen
        name="DetailGear"
        component={DetailGearScreen}
      />

    </Stack.Navigator>
  );
}

/*
  🔹 TAB NAVIGATION
*/
function TabNavigator({ route }) {

  /*
    🔥 AMBIL USERNAME LOGIN
  */
  const username =
    route?.params?.username || "Guest";

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#111827",
        },
      }}
    >

      {/* 🔹 HOME */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        initialParams={{ username }}
        options={{
          tabBarIcon: () =>
            <Home color="#22C55E" />,
        }}
      />

      {/* 🔹 KATALOG */}
      <Tab.Screen
        name="Katalog"
        component={KatalogStack}
        options={{
          tabBarIcon: () =>
            <Menu color="#22C55E" />,
        }}
      />

      {/* 🔹 GEAR */}
      <Tab.Screen
        name="Gear"
        component={GearListScreen}
        options={{
          tabBarIcon: () =>
            <Backpack color="#22C55E" />,
        }}
      />

      {/* 🔹 PROFILE */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{ username }}
        options={{
          tabBarIcon: () =>
            <User color="#22C55E" />,
        }}
      />

    </Tab.Navigator>
  );
}

/*
  🔥 ROOT STACK
*/
export default function App() {
  return (
    <NavigationContainer>

      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >

        {/* 🔹 LOGIN */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        {/* 🔹 REGISTER */}
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        {/* 🔹 MAIN APP */}
        <Stack.Screen
          name="MainApp"
          component={TabNavigator}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}