import React, { useState } from "react";
import { orderAPI } from "../services/api";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";

const GOLD_ACCENT = "#C49A5A";

const paymentMethods = [
  { id: "bank", name: "Transfer Bank", icon: "credit-card" },
  { id: "gopay", name: "GoPay", icon: "smartphone" },
  { id: "dana", name: "DANA", icon: "smartphone" },
];

const SectionTitle = ({ title }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

const CheckoutScreen = ({ route, navigation }) => {
  const {
    cartItems,
    subtotal,
    total,
    shippingCost,
    clearCart,
    addOrderToHistory,
    address: rawAddress,
  } = useCart();
  console.log("CART ITEMS:");
  console.log(JSON.stringify(cartItems, null, 2));

  const address = rawAddress || {
    name: "",
    phone: "",
    street: "",
    city: "",
    zip: "",
  };

  const [selectedPayment, setSelectedPayment] = useState("bank");

  const handlePayment = () => {
    if (!address.name || !address.street) {
      Alert.alert(
        "Alamat Belum Lengkap",
        "Silakan isi alamat pengiriman terlebih dahulu.",
      );
      return;
    }

    Alert.alert(
      "Konfirmasi Pembayaran",
      `Anda akan melakukan pembayaran sebesar Rp ${total.toLocaleString(
        "id-ID",
      )}. Lanjutkan?`,
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Ya, Bayar",
          onPress: async () => {
            try {
              const orderData = {
                payment_method: selectedPayment,
                shipping_address: `${address.street}, ${address.city}, ${address.zip}`,
                shipping_name: address.name,
                shipping_phone: address.phone,
              };
              const response = await orderAPI.createOrder(orderData);
              console.log("=== ORDER RESPONSE ===");
              console.log(JSON.stringify(response));
              console.log("response.data:", JSON.stringify(response.data));
              const newOrder = {
                id: response.data.id,
                created_at: new Date().toISOString(),
                items: cartItems.map((item) => ({
                  id: item.id,
                  quantity: item.quantity,
                  price: item.price,
                  product: {
                    name: item.name,
                    image: typeof item.image === "string" ? item.image : null,
                  },
                })),
                total_amount: String(total),
                status: "pending",
                shipping_name: address.name,
                shipping_phone: address.phone,
                shipping_address: `${address.street}, ${address.city}, ${address.zip}`,
              };
              addOrderToHistory(newOrder);
              clearCart();
              navigation.navigate("PaymentSuccessScreen");
            } catch (error) {
              console.log("Error checkout:", error.message);
              console.log("Error detail:", JSON.stringify(error));
              Alert.alert("Pembayaran Gagal", error.message);
            }
          },
        },
      ],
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
          <Text style={styles.headerTitle}>Pembayaran</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. Ringkasan Pesanan */}
          <SectionTitle title="Ringkasan Pesanan" />
          {cartItems.map((item) => {
          console.log("IMAGE URL:", item.image);
          return (
            <View key={item.id} style={styles.orderItemCard}>
              <Image
                source={
                  typeof item.image === "string"
                    ? { uri: item.image }
                    : item.image
                }
                style={styles.orderItemImage}
              />
              <View style={styles.orderItemDetails}>
                <Text style={styles.orderItemName}>{item.name}</Text>
                <Text style={styles.orderItemSize}>
                  {item.size} (x{item.quantity})
                </Text>
              </View>
              <Text style={styles.orderItemPrice}>{item.price}</Text>
            </View>
          );
        })}

          {/* 2. Alamat Pengiriman */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Alamat Pengiriman</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("AddressScreen")}
            >
              <Text style={styles.editText}>Ubah</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.addressCard}>
            <Feather name="map-pin" size={24} color={GOLD_ACCENT} />
            <View style={styles.addressDetails}>
              {address.name ? (
                <>
                  <Text style={styles.addressName}>
                    {address.name} ({address.phone})
                  </Text>
                  <Text style={styles.addressText}>
                    {`${address.street}, ${address.city}, ${address.zip}`}
                  </Text>
                </>
              ) : (
                <Text style={styles.addressText}>
                  Belum ada alamat. Tap "Ubah" untuk mengisi.
                </Text>
              )}
            </View>
          </View>

          {/* 3. Metode Pembayaran */}
          <View style={{ marginTop: 10 }}>
            <SectionTitle title="Metode Pembayaran" />
          </View>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={styles.paymentMethodCard}
              onPress={() => setSelectedPayment(method.id)}
            >
              <Feather name={method.icon} size={24} color={GOLD_ACCENT} />
              <Text style={styles.paymentMethodName}>{method.name}</Text>
              <View style={styles.radioOuter}>
                {selectedPayment === method.id && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}

          {/* 4. Total Belanja */}
          <View style={styles.summaryContainer}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Subtotal</Text>
              <Text style={styles.summaryValue}>
                Rp {subtotal.toLocaleString("id-ID")}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Biaya Pengiriman</Text>
              <Text style={styles.summaryValue}>
                Rp {shippingCost.toLocaleString("id-ID")}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalText}>Total</Text>
              <Text style={styles.totalValue}>
                Rp {total.toLocaleString("id-ID")}
              </Text>
            </View>
            <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
              <Text style={styles.payButtonText}>Bayar Sekarang</Text>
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
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  editText: {
    color: GOLD_ACCENT,
    fontSize: 14,
    fontWeight: "500",
  },
  orderItemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  orderItemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
    resizeMode: "contain",
  },
  orderItemDetails: {
    flex: 1,
  },
  orderItemName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
  orderItemSize: {
    color: "#CFCFCF",
    fontSize: 13,
  },
  orderItemPrice: {
    color: "#CFCFCF",
    fontSize: 14,
  },
  addressCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 12,
    padding: 16,
    alignItems: "flex-start",
  },
  addressDetails: {
    flex: 1,
    marginLeft: 16,
  },
  addressName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
  },
  addressText: {
    color: "#CFCFCF",
    fontSize: 14,
    lineHeight: 20,
  },
  paymentMethodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  paymentMethodName: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    marginLeft: 16,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: GOLD_ACCENT,
  },
  summaryContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 20,
    marginTop: 30,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryText: {
    color: "#CFCFCF",
    fontSize: 14,
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  totalRow: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
    paddingTop: 16,
  },
  totalText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  totalValue: {
    color: GOLD_ACCENT,
    fontSize: 16,
    fontWeight: "bold",
  },
  payButton: {
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 24,
    alignItems: "center",
  },
  payButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});

export default CheckoutScreen;
