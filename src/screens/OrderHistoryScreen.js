import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";
import { useFocusEffect } from "@react-navigation/native";

const GOLD_ACCENT = "#C49A5A";

const STATUS_COLORS = {
  "Sedang di Proses": "#F39C12",
  "Sedang Dikirim": "#3498DB",
  Selesai: "#2ECC71",
};

const OrderItem = ({ item, onPress }) => {
  const orderDate = new Date(item.created_at);
  const formattedDate = orderDate.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <TouchableOpacity style={styles.orderCard} onPress={onPress}>
      <View style={styles.cardHeader}>
        <Text style={styles.orderId}>Pesanan #{item.id}</Text>
        <Text style={styles.orderDate}>{formattedDate}</Text>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Status</Text>
          <Text
            style={[
              styles.detailValue,
              { color: STATUS_COLORS[item.status] || "#FFFFFF" },
              styles.statusText,
            ]}
          >
            {item.status}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Jumlah Item</Text>
          <Text style={styles.detailValue}>
            {(item.items || item.order_items || []).length} Produk
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Total Belanja</Text>
          <Text style={styles.totalValue}>
            Rp {parseFloat(item.total_amount || 0).toLocaleString("id-ID")}
          </Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <Text style={styles.detailsText}>Lihat Detail</Text>
        <Feather name="chevron-right" size={16} color={GOLD_ACCENT} />
      </View>
    </TouchableOpacity>
  );
};

const OrderHistoryScreen = ({ navigation }) => {
  const { orderHistory, refreshOrders } = useCart();

  useFocusEffect(
    useCallback(() => {
      refreshOrders();
    }, []),
  );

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
          <Text style={styles.headerTitle}>Riwayat Pesanan</Text>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={orderHistory}
          renderItem={({ item }) => (
            <OrderItem
              item={item}
              onPress={() =>
                navigation.navigate("OrderDetail", { order: item })
              }
            />
          )}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather name="clock" size={60} color="rgba(255,255,255,0.3)" />
              <Text style={styles.emptyText}>Belum ada riwayat pesanan</Text>
            </View>
          }
        />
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
  orderCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  orderId: { color: "#FFFFFF", fontWeight: "bold" },
  orderDate: { color: "#CFCFCF", fontSize: 12 },
  cardBody: { padding: 16 },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  detailLabel: { color: "#CFCFCF" },
  detailValue: { color: "#FFFFFF" },
  statusText: { fontWeight: "bold" },
  totalValue: { color: GOLD_ACCENT, fontWeight: "bold", fontSize: 16 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.05)",
  },
  detailsText: { color: GOLD_ACCENT, marginRight: 8 },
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
});

export default OrderHistoryScreen;
