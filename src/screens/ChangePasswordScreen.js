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
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";

const PasswordField = ({
  label,
  value,
  onChangeText,
  visible,
  onToggleVisibility,
  ...props
}) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#888"
        secureTextEntry={visible}
        {...props}
      />
      <TouchableOpacity onPress={onToggleVisibility} style={styles.eyeIcon}>
        <Feather name={visible ? "eye-off" : "eye"} size={20} color="#888" />
      </TouchableOpacity>
    </View>
  </View>
);

const ChangePasswordScreen = ({ navigation }) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [oldPasswordVisible, setOldPasswordVisible] = useState(true);
  const [newPasswordVisible, setNewPasswordVisible] = useState(true);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true);

  const handleSave = () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Semua kolom harus diisi.");
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Kata sandi baru dan konfirmasi tidak cocok.");
      return;
    }
    // Di sini Anda akan menambahkan logika untuk menyimpan kata sandi baru ke backend
    Alert.alert("Sukses", "Kata sandi Anda telah berhasil diubah.", [
      { text: "OK", onPress: () => navigation.goBack() },
    ]);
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
          <Text style={styles.headerTitle}>Ubah Kata Sandi</Text>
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
            <PasswordField
              label="Kata Sandi Lama"
              value={oldPassword}
              onChangeText={setOldPassword}
              visible={oldPasswordVisible}
              onToggleVisibility={() =>
                setOldPasswordVisible(!oldPasswordVisible)
              }
              placeholder="Masukkan kata sandi lama Anda"
            />
            <PasswordField
              label="Kata Sandi Baru"
              value={newPassword}
              onChangeText={setNewPassword}
              visible={newPasswordVisible}
              onToggleVisibility={() =>
                setNewPasswordVisible(!newPasswordVisible)
              }
              placeholder="Masukkan kata sandi baru"
            />
            <PasswordField
              label="Konfirmasi Kata Sandi Baru"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              visible={confirmPasswordVisible}
              onToggleVisibility={() =>
                setConfirmPasswordVisible(!confirmPasswordVisible)
              }
              placeholder="Ulangi kata sandi baru"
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
  scrollContainer: { padding: 20 },
  inputGroup: { marginBottom: 24 },
  label: { color: "#CFCFCF", fontSize: 14, marginBottom: 8 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  eyeIcon: { padding: 12 },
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

export default ChangePasswordScreen;
