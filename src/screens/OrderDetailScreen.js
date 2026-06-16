import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const GOLD_ACCENT = "#C49A5A";
const BASE_URL = "http://10.88.107.83:8000";

const STATUS_MAP = {
  diproses: "Sedang di Proses",
  dikirim: "Sedang Dikirim",
  selesai: "Selesai",
};

const STATUS_COLORS = {
  "Sedang di Proses": "#F39C12",
  "Sedang Dikirim": "#3498DB",
  Selesai: "#2ECC71",
};

const SectionTitle = ({ title }) => (
  <Text style={styles.sectionTitle}>{title}</Text>
);

const StatusTracker = ({ currentStatus }) => {
  const statuses = ["Sedang di Proses", "Sedang Dikirim", "Selesai"];
  const mappedStatus = STATUS_MAP[currentStatus] || currentStatus;
  const currentIndex = statuses.indexOf(mappedStatus);

  return (
    <View style={styles.trackerContainer}>
      {statuses.map((status, index) => {
        const isActive = index <= currentIndex;
        return (
          <React.Fragment key={status}>
            <View style={styles.statusPointContainer}>
              <View
                style={[
                  styles.statusPoint,
                  isActive && { backgroundColor: STATUS_COLORS[status] },
                  isActive && { borderColor: STATUS_COLORS[status] },
                ]}
              >
                {isActive && <Feather name="check" size={12} color="#000" />}
              </View>
              <Text style={[styles.statusLabel, isActive && { color: "#FFF" }]}>
                {status}
              </Text>
            </View>
            {index < statuses.length - 1 && (
              <View
                style={[
                  styles.trackerLine,
                  isActive &&
                    index < currentIndex && {
                      backgroundColor: STATUS_COLORS[statuses[index + 1]],
                    },
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const OrderDetailScreen = ({ route, navigation }) => {
  const { order } = route.params;

  const shippingAddress = {
    name: order.shipping_name,
    phone: order.shipping_phone,
    street: order.shipping_address,
  };

  const subtotal = order.items.reduce((sum, item) => {
    return sum + parseFloat(item.price) * item.quantity;
  }, 0);

  const shippingCost = parseFloat(order.total_amount) - subtotal;

  const getImageUrl = (url) => {
    if (!url) return null;
    if (url.startsWith("http")) return url;
    return `${BASE_URL}${url}`;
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
          <Text style={styles.headerTitle}>Detail Pesanan</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.orderInfo}>
            <Text style={styles.orderId}>Pesanan #{order.id}</Text>
            <Text style={styles.orderDate}>
              {new Date(order.created_at).toLocaleDateString("id-ID", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </Text>
          </View>

          <StatusTracker currentStatus={order.status} />

          <SectionTitle title="Produk" />
          {order.items.map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image
                source={{ uri: getImageUrl(item.product.image) }}
                style={styles.productImage}
              />
              <View style={styles.productDetails}>
                <Text style={styles.productName}>{item.product.name}</Text>
                <Text style={styles.productSize}>x{item.quantity}</Text>
              </View>
              <Text style={styles.productPrice}>
                Rp {parseFloat(item.price).toLocaleString("id-ID")}
              </Text>
            </View>
          ))}

          <SectionTitle title="Alamat Pengiriman" />
          <View style={styles.addressCard}>
            <Text style={styles.addressName}>{shippingAddress.name}</Text>
            <Text style={styles.addressText}>{shippingAddress.phone}</Text>
            <Text style={styles.addressText}>{shippingAddress.street}</Text>
          </View>

          <SectionTitle title="Metode Pembayaran" />
          <View style={styles.addressCard}>
            <Text style={styles.addressText}>
              {order.payment_method ? order.payment_method.toUpperCase() : "-"}
            </Text>
          </View>

          <SectionTitle title="Rincian Pembayaran" />
          <View style={styles.summaryCard}>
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
                Rp {parseFloat(order.total_amount).toLocaleString("id-ID")}
              </Text>
            </View>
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
  scrollContainer: { padding: 20, paddingBottom: 40 },
  orderInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  orderId: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
  orderDate: { color: "#CFCFCF", fontSize: 13 },
  trackerContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  statusPointContainer: { alignItems: "center", width: 80 },
  statusPoint: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  statusLabel: {
    color: "#888",
    fontSize: 11,
    marginTop: 8,
    textAlign: "center",
  },
  trackerLine: {
    flex: 1,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginTop: 11,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    marginTop: 20,
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
    resizeMode: "contain",
  },
  productDetails: { flex: 1 },
  productName: { color: "#FFFFFF", fontSize: 15, fontWeight: "500" },
  productSize: { color: "#CFCFCF", fontSize: 13 },
  productPrice: { color: "#CFCFCF", fontSize: 14 },
  addressCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
  },
  addressName: { color: "#FFF", fontWeight: "bold", marginBottom: 4 },
  addressText: { color: "#CFCFCF", lineHeight: 20 },
  summaryCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  summaryText: { color: "#CFCFCF" },
  summaryValue: { color: "#FFFFFF" },
  totalRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.05)",
  },
  totalText: { color: "#FFFFFF", fontWeight: "bold" },
  totalValue: { color: GOLD_ACCENT, fontWeight: "bold" },
});

export default OrderDetailScreen;
