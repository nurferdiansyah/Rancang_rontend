import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useCart } from "./CartContext";
import { allProducts, categories } from "../data/products";
import { productAPI, notificationAPI } from "../services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

const GOLD_ACCENT = "#C49A5A";

const SectionHeader = ({ title, onPress }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.seeAllText}>Lihat Semua</Text>
    </TouchableOpacity>
  </View>
);

const HomeScreen = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState("Wanita");
  const { toggleFavorite, isFavorite, addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [userName, setUserName] = useState("");
  const [userPhoto, setUserPhoto] = useState(null);

  // Ambil data user dari AsyncStorage
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem("user_data");
        if (userData) {
          const parsed = JSON.parse(userData);
          setUserName(parsed.name || "User");
          setUserPhoto(parsed.photo_url || null);
        }
      } catch (error) {
        console.log("Gagal load data user:", error.message);
      }
    };

    // Jalankan saat pertama kali
    fetchUserData();

    // ← Ini yang penting: refresh setiap kali layar difokuskan
    const unsubscribe = navigation.addListener("focus", fetchUserData);
    return unsubscribe;
  }, [navigation]);

  // Ambil jumlah notifikasi yang belum dibaca
  useEffect(() => {
    const fetchUnreadNotifications = async () => {
      try {
        const response = await notificationAPI.getAll();
        const notifications = response.data;
        const unread = notifications.filter(
          (n) => !n.is_read && n.read_at === null,
        ).length;
        setUnreadCount(unread);
      } catch (error) {
        console.log("Gagal load notifikasi:", error.message);
      }
    };
    fetchUnreadNotifications();

    // Refresh notifikasi setiap kali layar difokuskan
    const unsubscribe = navigation.addListener(
      "focus",
      fetchUnreadNotifications,
    );
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productAPI.getAll();
        setProducts(response.data);
      } catch (error) {
        console.log("Gagal load produk:", error.message);
        setProducts(allProducts);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const source = products.length > 0 ? products : allProducts;
    const newProducts = source.filter(
      (p) => p.category === activeCategory && (p.isNew || p.is_new),
    );
    const recommendations = source.filter(
      (p) => p.category === activeCategory && !(p.isNew || p.is_new),
    );
    return { newProducts, recommendations };
  }, [activeCategory, products]);

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.profileSection}>
                {userPhoto ? (
                  <Image
                    source={{ uri: userPhoto }}
                    style={styles.profileImage}
                  />
                ) : (
                  <Image
                    source={require("../../assets/images/profile.png")}
                    style={styles.profileImage}
                  />
                )}
                <View>
                  <Text style={styles.greetingText}>Hai,</Text>
                  <Text style={styles.profileName}>{userName || "User"}</Text>
                </View>
              </View>

              {/* Tombol notifikasi dengan badge */}
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate("NotificationScreen");
                }}
                style={{ position: "relative" }}
              >
                <Feather name="bell" size={24} color="#FFFFFF" />
                {unreadCount > 0 && (
                  <View style={styles.notifBadge}>
                    {unreadCount <= 9 ? (
                      <Text style={styles.notifBadgeText}>{unreadCount}</Text>
                    ) : (
                      <Text style={styles.notifBadgeText}>9+</Text>
                    )}
                  </View>
                )}
              </TouchableOpacity>
            </View>

            {/* Search Bar */}
            <TouchableOpacity
              style={styles.searchBarContainer}
              onPress={() => navigation.navigate("SearchScreen")}
              activeOpacity={0.8}
            >
              <Feather name="search" size={20} color="#CFCFCF" />
              <Text style={styles.searchInputPlaceholder}>
                Cari parfum favoritmu...
              </Text>
            </TouchableOpacity>

            {/* Promo Banner */}
            <ImageBackground
              source={require("../../assets/images/promo_banner.png")}
              style={styles.promoBanner}
              imageStyle={{ borderRadius: 20 }}
            >
              <View style={styles.bannerOverlay}>
                <Text style={styles.bannerTitle}>Koleksi Eksklusif</Text>
                <Text style={styles.bannerSubtitle}>
                  Diskon 30% Untuk Pendatang Baru
                </Text>
                <TouchableOpacity
                  style={styles.bannerButton}
                  onPress={() => navigation.navigate("PromoCollectionScreen")}
                >
                  <Text style={styles.bannerButtonText}>Beli Sekarang</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>

            {/* Categories */}
            <View style={styles.categoryContainer}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.name}
                  style={styles.categoryItem}
                  onPress={() => setActiveCategory(cat.name)}
                >
                  <View
                    style={[
                      styles.categoryIconCircle,
                      activeCategory === cat.name && styles.activeCategoryIcon,
                    ]}
                  >
                    <Feather name={cat.icon} size={30} color={GOLD_ACCENT} />
                  </View>
                  <Text style={styles.categoryLabel}>{cat.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Produk Terbaru */}
            <SectionHeader
              title="Produk Terbaru"
              onPress={() =>
                navigation.navigate("ProductListScreen", {
                  category: activeCategory,
                })
              }
            />
            <View style={styles.productGrid}>
              {filteredProducts.newProducts.map((product) => (
                <TouchableOpacity
                  key={product.id}
                  style={styles.productCardGrid}
                  onPress={() =>
                    navigation.navigate("ProductDetailScreen", {
                      productId: product.id,
                    })
                  }
                >
                  <Image
                    source={
                      typeof product.image === "string"
                        ? { uri: product.image }
                        : product.image
                    }
                    style={styles.productImageGrid}
                  />
                  <TouchableOpacity
                    style={styles.favoriteIconGrid}
                    onPress={() => toggleFavorite(product)}
                  >
                    <Feather
                      name="heart"
                      size={20}
                      color={
                        isFavorite(product.id)
                          ? GOLD_ACCENT
                          : "rgba(255,255,255,0.5)"
                      }
                    />
                  </TouchableOpacity>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productType}>{product.type}</Text>
                  <Text style={styles.productPrice}>{product.price}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Rekomendasi */}
            <SectionHeader
              title="Rekomendasi Untuk Anda"
              onPress={() =>
                navigation.navigate("ProductListScreen", {
                  category: activeCategory,
                })
              }
            />
            {filteredProducts.recommendations.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.recCard}
                onPress={() =>
                  navigation.navigate("ProductDetailScreen", {
                    productId: product.id,
                  })
                }
              >
                <Image
                  source={
                    typeof product.image === "string"
                      ? { uri: product.image }
                      : product.image
                  }
                  style={styles.recImage}
                />
                <View style={styles.recDetails}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productType}>{product.type}</Text>
                  <Text style={styles.productPrice}>{product.price}</Text>
                </View>
                <View style={styles.recActionButtons}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => toggleFavorite(product)}
                  >
                    <Feather
                      name="heart"
                      size={18}
                      color={isFavorite(product.id) ? GOLD_ACCENT : "#FFF"}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => {
                      addToCart(product);
                      navigation.navigate("MainApp", { screen: "Keranjang" });
                    }}
                  >
                    <Feather name="shopping-cart" size={18} color="#FFF" />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  contentContainer: { paddingHorizontal: 20, paddingBottom: 20 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
  },
  profileSection: { flexDirection: "row", alignItems: "center" },
  profileImage: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  greetingText: { color: "#CFCFCF", fontSize: 14 },
  profileName: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold" },
  notifBadge: {
    position: "absolute",
    top: -4,
    right: -6,
    backgroundColor: "red",
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  notifBadgeText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "bold",
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
  },
  searchInputPlaceholder: {
    flex: 1,
    color: "#CFCFCF",
    marginLeft: 10,
    fontSize: 16,
  },
  promoBanner: {
    height: 180,
    justifyContent: "center",
    padding: 20,
    marginBottom: 30,
  },
  bannerOverlay: {
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 10,
    borderRadius: 10,
  },
  bannerTitle: { color: "#FFFFFF", fontSize: 22, fontWeight: "bold" },
  bannerSubtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginVertical: 8,
  },
  bannerButton: {
    backgroundColor: GOLD_ACCENT,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  bannerButtonText: { color: "#000", fontWeight: "bold" },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
  },
  categoryItem: { alignItems: "center" },
  categoryIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  activeCategoryIcon: {
    backgroundColor: "rgba(196, 154, 90, 0.2)",
    borderColor: GOLD_ACCENT,
    borderWidth: 1,
  },
  categoryLabel: { color: GOLD_ACCENT, fontSize: 13 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
  seeAllText: { color: GOLD_ACCENT, fontSize: 14 },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  productCardGrid: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  productImageGrid: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: "contain",
  },
  favoriteIconGrid: {
    position: "absolute",
    top: 8,
    right: 8,
    padding: 8,
  },
  productName: { color: "#FFFFFF", fontSize: 15, fontWeight: "500" },
  productType: { color: "#CFCFCF", fontSize: 12, marginVertical: 2 },
  productPrice: {
    color: GOLD_ACCENT,
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 4,
  },
  recCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 18,
    padding: 12,
    marginBottom: 16,
    alignItems: "center",
  },
  recImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
    resizeMode: "contain",
  },
  recDetails: { flex: 1 },
  recActionButtons: {
    flexDirection: "column",
    justifyContent: "space-around",
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "rgba(196, 154, 90, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 4,
  },
});

export default HomeScreen;
