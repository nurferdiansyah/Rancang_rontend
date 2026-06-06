import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.paragraph}>{children}</Text>
  </View>
);

const TermsScreen = ({ navigation }) => {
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
          <Text style={styles.headerTitle}>Syarat & Ketentuan</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.updateText}>
            Terakhir diperbarui: 14 Desember 2025
          </Text>

          <Section title="1. Pendahuluan">
            Selamat datang di Aruna. Syarat dan Ketentuan ini mengatur
            penggunaan Anda atas aplikasi seluler kami. Dengan mengakses atau
            menggunakan layanan kami, Anda setuju untuk terikat oleh syarat dan
            ketentuan ini.
          </Section>

          <Section title="2. Akun Pengguna">
            Anda bertanggung jawab untuk menjaga kerahasiaan akun dan kata sandi
            Anda. Anda setuju untuk menerima tanggung jawab atas semua aktivitas
            yang terjadi di bawah akun Anda. Kami berhak menolak layanan,
            menghentikan akun, atau membatalkan pesanan atas kebijaksanaan kami.
          </Section>

          <Section title="3. Pembelian Produk">
            Semua pembelian melalui aplikasi kami tunduk pada ketersediaan
            produk. Kami telah berupaya semaksimal mungkin untuk menampilkan
            warna dan gambar produk kami seakurat mungkin. Kami tidak dapat
            menjamin bahwa tampilan warna monitor komputer Anda akan akurat.
          </Section>

          <Section title="4. Kebijakan Privasi">
            Penggunaan Anda atas aplikasi kami juga diatur oleh Kebijakan
            Privasi kami. Silakan tinjau Kebijakan Privasi kami untuk memahami
            praktik kami.
          </Section>

          <Section title="5. Perubahan Syarat">
            Kami berhak, atas kebijakan kami sendiri, untuk memperbarui,
            mengubah, atau mengganti bagian mana pun dari Syarat dan Ketentuan
            ini dengan memposting pembaruan dan perubahan ke aplikasi kami.
            Merupakan tanggung jawab Anda untuk memeriksa aplikasi kami secara
            berkala untuk perubahan.
          </Section>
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
  },
  updateText: {
    color: "#888",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: GOLD_ACCENT,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  paragraph: {
    color: "#CFCFCF",
    fontSize: 15,
    lineHeight: 24,
    textAlign: "justify",
  },
});

export default TermsScreen;
