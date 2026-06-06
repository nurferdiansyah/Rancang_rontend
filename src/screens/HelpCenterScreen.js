import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  LayoutAnimation,
  Platform,
  UIManager,
  Linking,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const faqs = [
  {
    question: "Bagaimana cara melacak pesanan saya?",
    answer:
      "Anda dapat melacak pesanan Anda melalui menu 'Riwayat Pesanan' di halaman profil. Klik pada pesanan yang ingin Anda lacak untuk melihat status pengiriman terkini.",
  },
  {
    question: "Apa saja metode pembayaran yang diterima?",
    answer:
      "Kami menerima pembayaran melalui transfer bank, kartu kredit (Visa, Mastercard), dan dompet digital seperti GoPay dan DANA.",
  },
  {
    question: "Berapa lama waktu pengiriman?",
    answer:
      "Waktu pengiriman standar adalah 2-5 hari kerja untuk wilayah Jabodetabek dan 5-10 hari kerja untuk luar Jabodetabek. Waktu dapat bervariasi tergantung pada lokasi Anda.",
  },
  {
    question: "Bisakah saya mengembalikan produk?",
    answer:
      "Ya, kami menerima pengembalian produk dalam waktu 7 hari setelah barang diterima, dengan syarat produk masih dalam kondisi tersegel dan belum digunakan. Silakan hubungi layanan pelanggan kami untuk memulai proses pengembalian.",
  },
];

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsOpen(!isOpen);
  };

  return (
    <View style={styles.accordionContainer}>
      <TouchableOpacity style={styles.accordionHeader} onPress={toggleOpen}>
        <Text style={styles.questionText}>{question}</Text>
        <Feather
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={20}
          color="#CFCFCF"
        />
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.accordionBody}>
          <Text style={styles.answerText}>{answer}</Text>
        </View>
      )}
    </View>
  );
};

const HelpCenterScreen = ({ navigation }) => {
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
          <Text style={styles.headerTitle}>Pusat Bantuan</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Pertanyaan Umum (FAQ)</Text>
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
            />
          ))}

          <Text style={styles.sectionTitle}>Hubungi Kami</Text>
          <View style={styles.contactContainer}>
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => Linking.openURL("mailto:support@aruna.com")}
            >
              <Feather name="mail" size={24} color={GOLD_ACCENT} />
              <Text style={styles.contactText}>support@aruna.com</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => Linking.openURL("tel:+622112345678")}
            >
              <Feather name="phone" size={24} color={GOLD_ACCENT} />
              <Text style={styles.contactText}>+62 21 1234 5678</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => navigation.navigate("LiveChatScreen")}
            >
              <Feather name="message-square" size={24} color={GOLD_ACCENT} />
              <Text style={styles.contactText}>Live Chat</Text>
            </TouchableOpacity>
          </View>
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
    padding: 20,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    marginTop: 10,
  },
  accordionContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    marginBottom: 12,
    overflow: "hidden",
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  questionText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    marginRight: 10,
  },
  accordionBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  answerText: {
    color: "#CFCFCF",
    fontSize: 14,
    lineHeight: 22,
  },
  contactContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  contactText: {
    color: "#FFFFFF",
    fontSize: 16,
    marginLeft: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
});

export default HelpCenterScreen;
