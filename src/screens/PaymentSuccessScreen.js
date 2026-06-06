import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const PaymentSuccessScreen = ({ navigation }) => {
  const handleBackToHome = () => {
    // Reset stack navigasi dan kembali ke tab Beranda
    navigation.reset({
      index: 0,
      routes: [{ name: "MainApp", state: { routes: [{ name: "Beranda" }] } }],
    });
  };

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.contentContainer}>
          <View style={styles.iconContainer}>
            <Feather name="check-circle" size={80} color={GOLD_ACCENT} />
          </View>
          <Text style={styles.title}>Pembayaran Berhasil!</Text>
          <Text style={styles.subtitle}>
            Pesanan Anda sedang kami proses. Terima kasih telah berbelanja.
          </Text>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={handleBackToHome}
          >
            <Text style={styles.homeButtonText}>Kembali ke Beranda</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(196, 154, 90, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  subtitle: {
    color: "#CFCFCF",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 40,
  },
  homeButton: {
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 40,
    alignItems: "center",
  },
  homeButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});

export default PaymentSuccessScreen;
