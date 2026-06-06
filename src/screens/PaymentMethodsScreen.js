import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const GOLD_ACCENT = "#C49A5A";

const PaymentMethodItem = ({ item, onOpenOptions }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardIconContainer}>
        <Feather name="credit-card" size={28} color={GOLD_ACCENT} />
      </View>
      <View style={styles.cardDetails}>
        <Text style={styles.cardType}>{item.cardType}</Text>
        <Text style={styles.cardNumber}>
          •••• •••• •••• {item.cardNumber.slice(-4)}
        </Text>
      </View>
      <Text style={styles.cardExpiry}>Exp: {item.expiryDate}</Text>
      <TouchableOpacity
        style={styles.moreButton}
        onPress={() => onOpenOptions(item)}
      >
        <Feather name="more-vertical" size={20} color="#CFCFCF" />
      </TouchableOpacity>
    </View>
  );
};

const PaymentMethodsScreen = ({ navigation }) => {
  const { paymentMethods, deletePaymentMethod } = useCart();

  const handleOptions = (method) => {
    Alert.alert("Opsi", "Pilih aksi untuk metode pembayaran ini.", [
      {
        text: "Ubah",
        onPress: () => navigation.navigate("AddEditPaymentMethod", { method }),
      },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => handleDelete(method),
      },
      { text: "Batal", style: "cancel" },
    ]);
  };

  const handleDelete = (method) => {
    Alert.alert(
      "Hapus Metode",
      `Apakah Anda yakin ingin menghapus kartu ${
        method.cardType
      } yang berakhir dengan ${method.cardNumber.slice(-4)}?`,
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Ya, Hapus",
          style: "destructive",
          onPress: () => deletePaymentMethod(method.id),
        },
      ]
    );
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
          <Text style={styles.headerTitle}>Metode Pembayaran</Text>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={paymentMethods}
          renderItem={({ item }) => (
            <PaymentMethodItem item={item} onOpenOptions={handleOptions} />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather
                name="credit-card"
                size={60}
                color="rgba(255,255,255,0.3)"
              />
              <Text style={styles.emptyText}>
                Belum ada metode pembayaran yang tersimpan.
              </Text>
            </View>
          }
        />

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate("AddEditPaymentMethod")}
          >
            <Feather name="plus" size={20} color="#000" />
            <Text style={styles.addButtonText}>Tambah Metode Baru</Text>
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
  listContainer: { padding: 20, flexGrow: 1 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardIconContainer: {
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  cardDetails: { flex: 1, marginLeft: 8 },
  cardType: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  cardNumber: { color: "#CFCFCF", fontSize: 14, marginTop: 4 },
  cardExpiry: { color: "#CFCFCF", fontSize: 13, marginRight: 8 },
  moreButton: { padding: 4 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  emptyText: {
    color: "rgba(255,255,255,0.5)",
    marginTop: 16,
    fontSize: 16,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
});

export default PaymentMethodsScreen;
