import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const AboutUsScreen = ({ navigation }) => {
  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Tentang Kami</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <Image
            source={require("../../assets/aruna_logo.png")}
            style={styles.logo}
          />
          <Text style={styles.title}>Selamat Datang di Aruna</Text>
          <Text style={styles.paragraph}>
            Di Aruna, kami percaya bahwa setiap aroma adalah sebuah cerita.
            Didirikan dengan hasrat untuk menciptakan wewangian yang tak
            terlupakan, kami mendedikasikan diri untuk meracik parfum
            berkualitas tinggi yang membangkitkan emosi dan meninggalkan kesan
            mendalam.
          </Text>
          <Text style={styles.paragraph}>
            Misi kami adalah menghadirkan kemewahan yang dapat diakses melalui
            koleksi parfum eksklusif yang dibuat dari bahan-bahan terbaik dari
            seluruh dunia. Setiap botol adalah hasil dari keahlian, seni, dan
            dedikasi untuk kesempurnaan.
          </Text>
          <Text style={styles.paragraph}>
            Terima kasih telah menjadi bagian dari perjalanan kami. Temukan
            aroma yang mewakili diri Anda dan biarkan cerita Anda dimulai
            bersama Aruna.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: { padding: 4 },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  scrollContainer: {
    padding: 24,
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 80,
    resizeMode: "contain",
    marginBottom: 24,
  },
  title: {
    color: GOLD_ACCENT,
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 24,
    fontFamily: "serif",
  },
  paragraph: {
    color: "#CFCFCF",
    fontSize: 15,
    lineHeight: 24,
    textAlign: "justify",
    marginBottom: 16,
  },
});

export default AboutUsScreen;
