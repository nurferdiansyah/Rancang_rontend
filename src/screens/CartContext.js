import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { cartAPI, orderAPI } from "../services/api";

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [address, setAddress] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);

  const loadOrdersFromAPI = async () => {
    try {
      const token = await AsyncStorage.getItem("auth_token");
      if (!token) return;
      const response = await orderAPI.getOrders();
      if (response.data && response.data.length > 0) {
        setOrderHistory(response.data);
      }
    } catch (error) {
      console.log("Gagal load orders dari API:", error.message);
    }
  };

  useEffect(() => {
    const loadCartFromAPI = async () => {
      try {
        const token = await AsyncStorage.getItem("auth_token");
        if (!token) return;
        const response = await cartAPI.getCart();
        if (response.data && response.data.length > 0) {
          const formatted = response.data.map((item) => ({
            ...item.product,
            quantity: item.quantity,
            cartId: item.id,
          }));
          setCartItems(formatted);
        }
      } catch (error) {
        console.log("Gagal load cart dari API:", error.message);
      }
    };

    loadCartFromAPI();
    loadOrdersFromAPI();
  }, []);

  const refreshOrders = async () => {
    await loadOrdersFromAPI();
  };

  const shippingCost = 12000;

  const calculateSubtotal = (items) => {
    return items.reduce((total, item) => {
      const rawPrice =
        typeof item.price === "string"
          ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
          : parseFloat(item.price);
      return total + rawPrice * item.quantity;
    }, 0);
  };

  const handleUpdateQuantity = (itemId, amount) => {
    const updatedCartItems = cartItems
      .map((item) => {
        if (item.id === itemId) {
          const newQuantity = item.quantity + amount;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    setCartItems(updatedCartItems);
  };

  const handleRemoveItem = (itemId) => {
    const updatedCartItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(updatedCartItems);
  };

  const addToCart = async (product) => {
    try {
      await cartAPI.addItem(product.id, 1);
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.id === product.id);
        if (existingItem) {
          return prevItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        } else {
          return [
            ...prevItems,
            { ...product, quantity: 1, size: product.size || "50 ml" },
          ];
        }
      });
    } catch (error) {
      console.log("Add to cart error:", error.message);
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const updateAddress = (newAddress) => {
    setAddress(newAddress);
  };

  const addOrderToHistory = (order) => {
    setOrderHistory((prevHistory) => [order, ...prevHistory]);
  };

  const addPaymentMethod = (method) => {
    setPaymentMethods((prev) => [
      ...prev,
      { ...method, id: `CARD-${Date.now()}` },
    ]);
  };

  const updatePaymentMethod = (updatedMethod) => {
    setPaymentMethods((prev) =>
      prev.map((method) =>
        method.id === updatedMethod.id ? updatedMethod : method,
      ),
    );
  };

  const deletePaymentMethod = (methodId) => {
    setPaymentMethods((prev) =>
      prev.filter((method) => method.id !== methodId),
    );
  };

  const isFavorite = (productId) => {
    return favoriteItems.some((item) => item.id === productId);
  };

  const toggleFavorite = (product) => {
    setFavoriteItems((prevFavorites) => {
      if (isFavorite(product.id)) {
        return prevFavorites.filter((item) => item.id !== product.id);
      } else {
        return [...prevFavorites, product];
      }
    });
  };

  useEffect(() => {
    const newSubtotal = calculateSubtotal(cartItems);
    if (cartItems.length === 0) {
      setSubtotal(0);
      setTotal(0);
      return;
    }
    setSubtotal(newSubtotal);
    setTotal(newSubtotal + shippingCost);
  }, [cartItems]);

  const value = {
    cartItems,
    subtotal,
    total,
    shippingCost,
    handleUpdateQuantity,
    addToCart,
    handleRemoveItem,
    address,
    updateAddress,
    clearCart,
    orderHistory,
    addOrderToHistory,
    refreshOrders,
    paymentMethods,
    addPaymentMethod,
    updatePaymentMethod,
    deletePaymentMethod,
    favoriteItems,
    toggleFavorite,
    isFavorite,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
