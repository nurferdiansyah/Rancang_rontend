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

const AppGuideScreen = ({ navigation }) => {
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
          <Text style={styles.headerTitle}>Petunjuk Penggunaan</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <Section title="1. Menjelajahi Produk">
            Anda dapat melihat berbagai produk kami langsung dari halaman
            Beranda. Gunakan filter kategori (Wanita, Pria, Unisex, Hadiah)
            untuk menemukan produk yang sesuai dengan preferensi Anda. Tekan
            tombol "Lihat Semua" untuk melihat seluruh koleksi dari kategori
            tersebut.
          </Section>

          <Section title="2. Mencari Produk">
            Gunakan ikon pencarian di halaman Beranda untuk masuk ke halaman
            pencarian. Ketik nama produk yang Anda cari. Sebelum mengetik, Anda
            juga akan melihat daftar "Pencarian Populer" untuk inspirasi.
          </Section>

          <Section title="3. Menambah ke Favorit">
            Sukai produk dengan menekan ikon hati (love) pada setiap kartu
            produk. Produk yang Anda sukai akan muncul di halaman Favorit (ikon
            hati di menu bawah) untuk memudahkan Anda menemukannya kembali.
          </Section>

          <Section title="4. Menambah ke Keranjang">
            Tambahkan produk ke keranjang belanja dengan menekan tombol
            keranjang atau tombol "Tambah ke Keranjang" di halaman detail
            produk. Anda dapat mengatur jumlah produk di halaman Keranjang.
          </Section>

          <Section title="5. Proses Checkout">
            Setelah selesai memilih produk, masuk ke halaman Keranjang dan tekan
            tombol "Checkout". Periksa kembali ringkasan pesanan, alamat
            pengiriman, dan pilih metode pembayaran Anda sebelum menyelesaikan
            transaksi.
          </Section>

          <Section title="6. Mengelola Akun">
            Di halaman Profil, Anda dapat mengubah kata sandi, melihat riwayat
            pesanan, mengatur alamat pengiriman, dan mengelola metode pembayaran
            Anda.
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

export default AppGuideScreen;
