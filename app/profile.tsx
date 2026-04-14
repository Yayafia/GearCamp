import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Home, Menu, Backpack, User } from "lucide-react-native";

import ProfileInfoCard from "../src/components/ProfileInfoCard";

export default function ProfileScreen() {
  const router = useRouter();

  const handleEditProfile = () => {
    Alert.alert("Info", "Fitur Edit Profile belum tersedia");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Berhasil logout dari akun");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header Profile */}
      <View style={styles.profileContainer}>
        <Image
          source={{ uri: "https://i.pravatar.cc/300" }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Outdoor Explorer</Text>
        <Text style={styles.email}>gearcamp.user@email.com</Text>
      </View>

      {/* Statistik User */}
      <ProfileInfoCard label="Total Gear Saya" value="12 Item" />
      <ProfileInfoCard label="Gear Siap Pakai" value="8 Item" />
      <ProfileInfoCard label="Belum Dicek" value="4 Item" />

      {/* Action Button */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={handleEditProfile}
      >
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      {/* Navbar */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.push("/")}>
          <Home color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/katalog")}>
          <Menu color="#94A3B8" size={22} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/gear/listgearsaya")}>
          <Backpack color="#94A3B8" size={22} />
        </TouchableOpacity>

        <User color="#22C55E" size={22} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:"#020617",padding:20},
  profileContainer:{alignItems:"center",marginBottom:25},
  avatar:{width:110,height:110,borderRadius:60},
  name:{fontSize:22,fontWeight:"bold",color:"#E5E7EB",marginTop:10},
  email:{color:"#94A3B8",marginBottom:20},
  editButton:{backgroundColor:"#22C55E",padding:14,borderRadius:12,alignItems:"center",marginTop:8},
  editButtonText:{color:"#FFF",fontWeight:"bold"},
  logoutButton:{backgroundColor:"#EF4444",padding:14,borderRadius:12,alignItems:"center",marginTop:12},
  logoutButtonText:{color:"#FFF",fontWeight:"bold"},
  navbar:{position:"absolute",bottom:0,width:"100%",backgroundColor:"#111827",flexDirection:"row",justifyContent:"space-around",paddingVertical:12},
});