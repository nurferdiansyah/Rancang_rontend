import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "./CartContext";

const GOLD_ACCENT = "#C49A5A";

const CartScreen = ({ navigation }) => {
  const {
    cartItems,
    subtotal,
    total,
    shippingCost,
    handleUpdateQuantity,
    handleRemoveItem,
  } = useCart();

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Keranjang</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Daftar Produk */}
          {cartItems.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Feather
                name="shopping-cart"
                size={60}
                color="rgba(255,255,255,0.3)"
              />
              <Text style={styles.emptyText}>Keranjang Anda kosong</Text>
            </View>
          ) : (
            <>
              {cartItems.map((item) => (
                <View key={item.id} style={styles.productCard}>
                  <Image
                    source={
                      typeof item.image === "string"
                        ? { uri: item.image }
                        : item.image
                    }
                    style={styles.productImage}
                  />
                  <View style={styles.productDetails}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productSize}>{item.size}</Text>
                    <Text style={styles.productPrice}>
                      Rp {parseFloat(item.price || 0).toLocaleString("id-ID")}
                    </Text>
                  </View>

                  {/* Kontrol Kuantitas */}
                  <View style={styles.quantityControl}>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => handleUpdateQuantity(item.id, -1)}
                    >
                      <Feather name="minus" size={16} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.quantity}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyButton}
                      onPress={() => handleUpdateQuantity(item.id, 1)}
                    >
                      <Feather name="plus" size={16} color="#FFF" />
                    </TouchableOpacity>
                  </View>

                  {/* Tombol Hapus */}
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveItem(item.id)}
                  >
                    <Feather name="trash-2" size={20} color="#CFCFCF" />
                  </TouchableOpacity>
                </View>
              ))}

              {/* Ringkasan Total */}
              <View style={styles.summaryContainer}>
                <Text style={styles.summaryTitle}>Total Belanja</Text>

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

                <TouchableOpacity
                  style={styles.checkoutButton}
                  onPress={() => navigation.navigate("CheckoutScreen")}
                >
                  <Text style={styles.checkoutButtonText}>Checkout</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  scrollContainer: {
    padding: 20,
    paddingBottom: 120, // Ruang untuk bottom navigation
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  emptyText: {
    color: "rgba(255,255,255,0.5)",
    marginTop: 16,
    fontSize: 18,
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  productImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
    resizeMode: "contain",
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
  productSize: {
    color: "#CFCFCF",
    fontSize: 13,
    marginVertical: 2,
  },
  productPrice: {
    color: GOLD_ACCENT,
    fontSize: 15,
    fontWeight: "bold",
  },
  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
  },
  qtyButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  quantity: {
    color: "#FFFFFF",
    fontSize: 16,
    marginHorizontal: 10,
  },
  removeButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  summaryContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  summaryTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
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
  checkoutButton: {
    backgroundColor: GOLD_ACCENT,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 24,
    alignItems: "center",
  },
  checkoutButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});

export default CartScreen;
