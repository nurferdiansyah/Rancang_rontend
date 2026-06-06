import React, { useState, useEffect } from "react";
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
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const GOLD_ACCENT = "#C49A5A";

const InputField = ({ label, value, onChangeText, ...props }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#888"
        {...props}
      />
    </View>
  </View>
);

const AddEditPaymentMethodScreen = ({ route, navigation }) => {
  const { addPaymentMethod, updatePaymentMethod } = useCart();
  const methodToEdit = route.params?.method;

  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  useEffect(() => {
    if (methodToEdit) {
      setCardHolder(methodToEdit.cardHolder);
      setCardNumber(methodToEdit.cardNumber);
      setExpiryDate(methodToEdit.expiryDate);
      setCvv(methodToEdit.cvv);
    }
  }, [methodToEdit]);

  const handleSave = () => {
    if (!cardHolder || !cardNumber || !expiryDate || !cvv) {
      Alert.alert("Error", "Semua kolom harus diisi.");
      return;
    }

    const newMethodData = {
      cardHolder,
      cardNumber,
      expiryDate,
      cvv,
      cardType: cardNumber.startsWith("4") ? "Visa" : "Mastercard", // Logika sederhana
    };

    if (methodToEdit) {
      updatePaymentMethod({ ...newMethodData, id: methodToEdit.id });
    } else {
      addPaymentMethod(newMethodData);
    }
    navigation.goBack();
  };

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
          <Text style={styles.headerTitle}>
            {methodToEdit ? "Ubah Metode" : "Tambah Metode"}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <InputField
              label="Nama Pemegang Kartu"
              value={cardHolder}
              onChangeText={setCardHolder}
              placeholder="Masukkan nama lengkap"
            />
            <InputField
              label="Nomor Kartu"
              value={cardNumber}
              onChangeText={setCardNumber}
              placeholder="•••• •••• •••• ••••"
              keyboardType="number-pad"
              maxLength={16}
            />
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <View style={{ width: "48%" }}>
                <InputField
                  label="Tanggal Kedaluwarsa"
                  value={expiryDate}
                  onChangeText={setExpiryDate}
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </View>
              <View style={{ width: "48%" }}>
                <InputField
                  label="CVV"
                  value={cvv}
                  onChangeText={setCvv}
                  placeholder="•••"
                  keyboardType="number-pad"
                  maxLength={3}
                  secureTextEntry
                />
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Simpan</Text>
          </TouchableOpacity>
        </View>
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
  scrollContainer: { padding: 20 },
  inputGroup: { marginBottom: 20 },
  label: { color: "#CFCFCF", fontSize: 14, marginBottom: 8 },
  inputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  input: {
    color: "#FFFFFF",
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  saveButton: {
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});

export default AddEditPaymentMethodScreen;
