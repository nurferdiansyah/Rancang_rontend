import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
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

const AddressScreen = ({ route, navigation }) => {
  const { address: currentAddress, updateAddress } = useCart();
  const [address, setAddress] = useState(
    currentAddress || { name: "", phone: "", street: "", city: "", zip: "" },
  ); // State lokal untuk form

  const handleSave = () => {
    updateAddress(address); // Simpan alamat ke state global
    navigation.goBack(); // Kembali ke layar sebelumnya (CheckoutScreen)
  };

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
          <Text style={styles.headerTitle}>Alamat Pengiriman</Text>
          <View style={{ width: 40 }} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            <InputField
              label="Nama Penerima"
              value={address.name}
              onChangeText={(text) => setAddress({ ...address, name: text })}
              placeholder="Masukkan nama lengkap"
            />
            <InputField
              label="Nomor Telepon"
              value={address.phone}
              onChangeText={(text) => setAddress({ ...address, phone: text })}
              placeholder="Contoh: 08123456789"
              keyboardType="phone-pad"
            />
            <InputField
              label="Alamat Lengkap"
              value={address.street}
              onChangeText={(text) => setAddress({ ...address, street: text })}
              placeholder="Nama jalan, nomor rumah, kelurahan..."
              multiline
              numberOfLines={3}
            />
            <InputField
              label="Kota atau Kecamatan"
              value={address.city}
              onChangeText={(text) => setAddress({ ...address, city: text })}
              placeholder="Masukkan kota atau kecamatan"
            />
            <InputField
              label="Kode Pos"
              value={address.zip}
              onChangeText={(text) => setAddress({ ...address, zip: text })}
              placeholder="Masukkan kode pos"
              keyboardType="number-pad"
            />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Tombol Simpan */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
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
  scrollContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: "#CFCFCF",
    fontSize: 14,
    marginBottom: 8,
  },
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
    textAlignVertical: "top",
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

export default AddressScreen;
