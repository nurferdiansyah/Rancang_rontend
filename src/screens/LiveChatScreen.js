import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

// Logika bot sederhana
const getBotResponse = (message) => {
  const lowerCaseMessage = message.toLowerCase();
  if (
    lowerCaseMessage.includes("lacak") ||
    lowerCaseMessage.includes("pesanan")
  ) {
    return "Anda dapat melacak pesanan Anda di menu 'Riwayat Pesanan' pada halaman profil.";
  }
  if (lowerCaseMessage.includes("pembayaran")) {
    return "Kami menerima pembayaran melalui Transfer Bank, Kartu Kredit, GoPay, dan DANA.";
  }
  if (lowerCaseMessage.includes("pengiriman")) {
    return "Waktu pengiriman standar kami adalah 2-5 hari kerja. Anda akan menerima notifikasi saat pesanan dikirim.";
  }
  if (
    lowerCaseMessage.includes("pengembalian") ||
    lowerCaseMessage.includes("kembali")
  ) {
    return "Produk dapat dikembalikan dalam 7 hari setelah diterima jika masih dalam kondisi tersegel. Silakan hubungi support@aruna.com untuk proses lebih lanjut.";
  }
  if (lowerCaseMessage.includes("halo") || lowerCaseMessage.includes("hai")) {
    return "Halo! Ada yang bisa saya bantu?";
  }
  if (lowerCaseMessage.includes("terima kasih")) {
    return "Sama-sama! Senang bisa membantu.";
  }
  return "Maaf, saya belum mengerti pertanyaan Anda. Anda bisa mencoba bertanya tentang 'pelacakan pesanan', 'pembayaran', atau 'pengiriman'.";
};

const LiveChatScreen = ({ navigation }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Halo! Selamat datang di Live Chat Aruna. Ada yang bisa saya bantu?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollViewRef = useRef();

  const handleSend = () => {
    if (input.trim().length === 0) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Bot merespons setelah jeda singkat
    setTimeout(() => {
      const botResponseText = getBotResponse(input);
      const botMessage = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Live Chat</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={styles.chatContainer}
          >
            {messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageBubble,
                  msg.sender === "user"
                    ? styles.userMessage
                    : styles.botMessage,
                ]}
              >
                <Text style={styles.messageText}>{msg.text}</Text>
              </View>
            ))}
          </ScrollView>

          <View style={styles.inputArea}>
            <TextInput
              style={styles.textInput}
              value={input}
              onChangeText={setInput}
              placeholder="Ketik pesan Anda..."
              placeholderTextColor="#888"
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
              <Feather name="send" size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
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
  chatContainer: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 12,
    borderRadius: 18,
    marginBottom: 10,
  },
  userMessage: {
    backgroundColor: GOLD_ACCENT,
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  botMessage: {
    backgroundColor: "#333",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    color: "#FFFFFF",
    fontSize: 15,
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
    backgroundColor: "#000",
  },
  textInput: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: "#FFF",
    marginRight: 10,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: GOLD_ACCENT,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default LiveChatScreen;
