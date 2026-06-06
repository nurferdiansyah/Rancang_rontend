import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, StatusBar } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";

/**
 * SplashScreen component
 *
 * @param {object} props - Komponen props.
 * @param {object} props.navigation - Objek navigasi dari React Navigation.
 */
const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem("auth_token");
        const timer = setTimeout(() => {
          navigation.replace(token ? "MainApp" : "OnboardingScreen");
        }, 3000);
        return () => clearTimeout(timer);
      } catch (error) {
        setTimeout(() => {
          navigation.replace("OnboardingScreen");
        }, 3000);
      }
    };
    checkAuth();
  }, [navigation]);

  return (
    <LinearGradient
      colors={["#1A1310", "#000000", "#2D211A"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1A1310" />
      <View style={styles.contentContainer}>
        <Image
          source={require("../../assets/aruna_logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // Menggeser konten sedikit ke atas dari pusat vertikal
    transform: [{ translateY: -40 }],
  },
  logo: {
    width: 150, // Sesuaikan ukuran logo Anda
    height: 150, // Sesuaikan ukuran logo Anda
  },
  brandName: {
    // Font Serif Elegan (fallback ke default serif jika font kustom tidak ada)
    fontFamily: "serif",
    fontSize: 30, // Ukuran font antara 26-32px
    color: "#D7B075", // Warna Gold Metallic
    fontWeight: "500", // Medium weight
    letterSpacing: 2, // Sedikit melebar
    textTransform: "uppercase", // Huruf kapital semua
    marginTop: 16, // Jarak dari logo
  },
});

export default SplashScreen;

/*
Catatan Penting untuk Developer:
1.  Struktur File: Perubahan ini diterapkan pada `src/screens/SplashScreen.js`. Pastikan tidak ada file `SplashScreen.js` duplikat di folder root proyek Anda untuk menghindari konflik impor.
2.  Font Kustom: Untuk mendapatkan tampilan yang persis seperti desain (misal: menggunakan font Cinzel atau Playfair Display), Anda perlu menambahkan file font tersebut ke dalam proyek Anda dan mengkonfigurasinya di `expo-font`. Saat ini, `fontFamily: 'serif'` digunakan sebagai alternatif.
3.  Navigasi: Logika navigasi tetap sama, layar akan otomatis berpindah ke `OnboardingScreen` setelah 3 detik.
*/
