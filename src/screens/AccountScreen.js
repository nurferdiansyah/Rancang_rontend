import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const GOLD_ACCENT = "#C49A5A";
const DESTRUCTIVE_RED = "#A93226";

const menuItems = [
  { icon: "lock", title: "Ubah Kata Sandi", screen: "ChangePassword" },
  { icon: "clock", title: "Riwayat Pesanan", screen: "OrderHistory" },
  { icon: "map-pin", title: "Alamat Pengiriman", screen: "AddressScreen" },
  { icon: "credit-card", title: "Metode Pembayaran", screen: "PaymentMethods" },
  { icon: "help-circle", title: "Pusat Bantuan", screen: "HelpCenter" },
  { icon: "book", title: "Petunjuk Penggunaan", screen: "AppGuideScreen" },
  { icon: "info", title: "Tentang Kami", screen: "AboutUs" },
  { icon: "book-open", title: "Syarat & Ketentuan", screen: "Terms" },
];

const AccountScreen = ({ navigation }) => {
  const { user } = useCart();

  const handleLogout = () => {
    Alert.alert("Keluar", "Apakah Anda yakin ingin keluar dari akun Anda?", [
      {
        text: "Batal",
        style: "cancel",
      },
      {
        text: "Ya, Keluar",
        style: "destructive",
        onPress: () => {
          // Reset navigasi ke layar Login
          navigation.reset({
            index: 0,
            routes: [{ name: "LoginScreen" }],
          });
        },
      },
    ]);
  };

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Info Profil */}
          <View style={styles.profileInfoContainer}>
            <View style={styles.profileImageContainer}>
              <Image
                source={
                  user.image
                    ? { uri: user.image }
                    : require("../../assets/images/profile.png")
                }
                style={styles.profileImage}
              />
              <TouchableOpacity
                style={styles.editIcon}
                onPress={() => navigation.navigate("EditProfileScreen")}
              >
                <Feather name="edit-2" size={14} color="#000" />
              </TouchableOpacity>
            </View>
            <Text style={styles.profileName}>{user.name}</Text>
            <Text style={styles.profileEmail}>{user.email}</Text>
          </View>

          {/* Daftar Menu */}
          <View style={styles.menuContainer}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.title}
                style={styles.menuItem}
                onPress={() => navigation.navigate(item.screen)}
              >
                <View style={styles.menuIconContainer}>
                  <Feather name={item.icon} size={20} color={GOLD_ACCENT} />
                </View>
                <Text style={styles.menuItemText}>{item.title}</Text>
                <Feather name="chevron-right" size={20} color="#888" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Tombol Logout */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <View style={styles.menuIconContainer}>
              <Feather name="log-out" size={20} color={DESTRUCTIVE_RED} />
            </View>
            <Text style={[styles.menuItemText, { color: DESTRUCTIVE_RED }]}>
              Keluar
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  scrollContainer: {
    padding: 20,
    paddingBottom: 120, // Ruang untuk bottom navigation
  },
  profileInfoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  profileImageContainer: {
    position: "relative",
    marginBottom: 12,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: GOLD_ACCENT,
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: GOLD_ACCENT,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  profileEmail: {
    color: "#CFCFCF",
    fontSize: 14,
    marginTop: 4,
  },
  menuContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.05)",
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  menuItemText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: "rgba(169, 50, 38, 0.15)",
    borderRadius: 16,
    marginTop: 20,
  },
});

export default AccountScreen;
