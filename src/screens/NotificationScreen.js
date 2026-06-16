import React, { useState, useEffect } from "react";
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
import { notificationAPI } from "../services/api";

const GOLD_ACCENT = "#C49A5A";

// --- Dummy Data ---

const NotificationItem = ({ item }) => {
  const iconColor = {
    promo: "#D9B573",
    order: "#87CEEB",
    info: "#90EE90",
  };

  return (
    <View style={[styles.notificationCard, !item.read && styles.unreadCard]}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: iconColor[item.type] || GOLD_ACCENT },
        ]}
      >
        <Feather name={item.icon} size={22} color="#000" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationMessage}>{item.message}</Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
      {!item.read && <View style={styles.unreadDot} />}
    </View>
  );
};

const NotificationScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndMarkAll = async () => {
      try {
        const response = await notificationAPI.getAll();
        const formatted = response.data.map((item) => ({
          id: String(item.id),
          type: item.type,
          icon:
            item.type === "promo"
              ? "tag"
              : item.type === "order"
                ? "truck"
                : "info",
          title: item.title,
          message: item.message,
          time: new Date(item.created_at).toLocaleDateString("id-ID"),
          read: item.is_read,
        }));
        setNotifications(formatted);

        // ← Tandai semua yang belum dibaca sekaligus saat layar dibuka
        const unreadIds = response.data
          .filter((n) => !n.is_read)
          .map((n) => n.id);

        if (unreadIds.length > 0) {
          await Promise.all(
            unreadIds.map((id) => notificationAPI.markRead(id)),
          );
          // Update state lokal juga
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
        }
      } catch (error) {
        console.log("Gagal load notifikasi:", error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAndMarkAll();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await notificationAPI.markRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
      );
    } catch (error) {
      console.log("Gagal tandai dibaca:", error.message);
    }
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
          <Text style={styles.headerTitle}>Notifikasi</Text>
          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={notifications}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleMarkAsRead(item.id)}>
              <NotificationItem item={item} />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather
                name="bell-off"
                size={60}
                color="rgba(255,255,255,0.3)"
              />
              <Text style={styles.emptyText}>Belum ada notifikasi</Text>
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
  notificationCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
  },
  unreadCard: {
    backgroundColor: "rgba(196, 154, 90, 0.1)",
    borderColor: "rgba(196, 154, 90, 0.3)",
    borderWidth: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  textContainer: { flex: 1 },
  notificationTitle: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  notificationMessage: { color: "#CFCFCF", fontSize: 14, marginVertical: 4 },
  notificationTime: { color: "rgba(255, 255, 255, 0.5)", fontSize: 12 },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: GOLD_ACCENT,
    marginLeft: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "rgba(255,255,255,0.5)",
    marginTop: 16,
    fontSize: 16,
  },
});

export default NotificationScreen;
