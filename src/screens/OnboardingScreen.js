import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

const OnboardingScreen = ({ navigation }) => {
  // Placeholder untuk gambar produk. Ganti dengan path gambar botol parfum Anda.
  // const perfumeImage = require('../../assets/perfume_bottle.png');

  return (
    <LinearGradient
      colors={["#000000", "#1B1612", "#2A2018"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          {/* 1. Logo Header */}
          <Image
            source={require("../../assets/aruna_logo.png")}
            style={styles.headerLogo}
            resizeMode="contain"
          />

          {/* 2. Teks Konten */}
          <View style={styles.textContainer}>
            <Text style={styles.headline}>
              Wangi yang bertahan kesan yang mendalam
            </Text>
            <Text style={styles.subheadline}>
              Setiap aroma memiliki cerita. Mari temukan ceritamu.
            </Text>
          </View>

          {/* 3. Gambar Produk */}
          <View style={styles.productImageContainer}>
            <Image
              source={require("../../assets/images/onboarding_product.png")}
              style={styles.productImage}
              resizeMode="contain"
            />
          </View>

          {/* 4. Tombol CTA */}
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => navigation.navigate("LoginScreen")}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaButtonText}>Mulai</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 25,
    paddingBottom: 40, // Jarak bawah untuk tombol
  },
  headerLogo: {
    width: 100,
    height: 60,
    alignSelf: "center",
    marginTop: 20, // Margin atas dari safe area
    marginBottom: 40,
  },
  textContainer: {
    alignItems: "flex-start", // Align teks ke kiri
  },
  headline: {
    fontFamily: "serif", // Gunakan font kustom seperti 'PlayfairDisplay-Regular'
    fontSize: 26,
    color: "#FFFFFF",
    lineHeight: 34, // 1.3x dari fontSize
    marginBottom: 12,
  },
  subheadline: {
    fontFamily: Platform.OS === "ios" ? "System" : "sans-serif", // Gunakan font kustom seperti 'Inter-Light'
    fontSize: 15,
    color: "#D5D5D5",
    lineHeight: 21, // 1.4x dari fontSize
  },
  productImageContainer: {
    flex: 1, // Mengisi ruang yang tersisa
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 32,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  ctaButton: {
    backgroundColor: "rgba(27, 27, 27, 0.85)", // #1B1B1B dengan opacity
    borderRadius: 100, // Pill shape
    height: 54,
    width: "80%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    // Shadow halus
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 8, // Untuk shadow di Android
    // Tambahkan border untuk meningkatkan visibilitas
    borderWidth: 1,
    borderColor: "#D9B573", // Warna emas yang sama dengan teks
  },
  ctaButtonText: {
    fontSize: 16,
    color: "#D9B573", // Gold
    fontWeight: "500", // Medium
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
});

export default OnboardingScreen;