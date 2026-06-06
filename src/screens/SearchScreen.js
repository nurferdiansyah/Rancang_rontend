import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { allProducts } from "../data/products";
import { productAPI } from "../services/api";

const GOLD_ACCENT = "#C49A5A";

const SearchResultItem = ({ item, onPress }) => (
  <TouchableOpacity style={styles.popularItem} onPress={onPress}>
    <Image source={item.image} style={styles.popularImage} />
    <View style={{ flex: 1 }}>
      <Text style={styles.popularName}>{item.name}</Text>
      <Text style={styles.productType}>{item.type}</Text>
    </View>
    <Text style={styles.productPrice}>{item.price}</Text>
  </TouchableOpacity>
);

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const response = await productAPI.getAll({ is_recommended: true });
        setPopularProducts(response.data.slice(0, 3));
      } catch (error) {
        console.log("Gagal load popular:", error.message);
        // fallback ke data lokal
        const local = allProducts.filter((p) => ["1", "3", "4"].includes(p.id));
        setPopularProducts(local);
      }
    };
    loadPopular();
  }, []);

  useEffect(() => {
    const searchProducts = async () => {
      if (searchQuery.trim().length <= 1) {
        setSearchResults([]);
        return;
      }
      try {
        const response = await productAPI.getAll({ search: searchQuery });
        setSearchResults(response.data);
      } catch (error) {
        console.log("Gagal search produk:", error.message);
        // fallback ke data lokal
        const filtered = allProducts.filter((p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()),
        );
        setSearchResults(filtered);
      }
    };
    searchProducts();
  }, [searchQuery]);

  return (
    <LinearGradient colors={["#000000", "#1A1108"]} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header dengan Input Pencarian */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.searchBarContainer}>
            <Feather name="search" size={20} color="#CFCFCF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Cari parfum..."
              placeholderTextColor="#CFCFCF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true} // Langsung fokus saat layar terbuka
            />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {searchQuery.trim().length <= 1 ? (
            // Tampilkan Pencarian Populer jika query kosong atau terlalu pendek
            <>
              <Text style={styles.sectionTitle}>Pencarian Populer</Text>
              {popularProducts.map((item) => (
                <SearchResultItem
                  key={`popular-${item.id}`}
                  item={item}
                  onPress={() =>
                    navigation.navigate("ProductDetailScreen", {
                      productId: item.id,
                    })
                  }
                />
              ))}
            </>
          ) : searchResults.length > 0 ? (
            // Tampilkan hasil pencarian jika ada
            <>
              <Text style={styles.sectionTitle}>
                Hasil Pencarian ({searchResults.length})
              </Text>
              {searchResults.map((item) => (
                <SearchResultItem
                  key={`search-${item.id}`}
                  item={item}
                  onPress={() =>
                    navigation.navigate("ProductDetailScreen", {
                      productId: item.id,
                    })
                  }
                />
              ))}
            </>
          ) : (
            // Tampilkan pesan jika tidak ada hasil
            <View style={styles.emptyContainer}>
              <Feather name="search" size={60} color="rgba(255,255,255,0.3)" />
              <Text style={styles.emptyText}>Produk tidak ditemukan</Text>
              <Text style={styles.emptySubText}>
                Coba gunakan kata kunci lain untuk "{searchQuery}".
              </Text>
            </View>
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: { padding: 4, marginRight: 12 },
  searchBarContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 20,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    marginLeft: 10,
    fontSize: 16,
    height: 44,
  },
  scrollContainer: {
    padding: 20,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  popularItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  popularImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 16,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  popularName: {
    flex: 1,
    color: "#CFCFCF",
    fontSize: 16,
  },
  productType: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 13,
    marginTop: 2,
  },
  productPrice: {
    color: GOLD_ACCENT,
    fontSize: 14,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
  },
  emptyText: {
    color: "rgba(255,255,255,0.8)",
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
  emptySubText: {
    color: "rgba(255,255,255,0.5)",
    marginTop: 8,
    fontSize: 14,
    textAlign: "center",
  },
});

export default SearchScreen;
