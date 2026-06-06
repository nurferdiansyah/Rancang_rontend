import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://10.147.109.83:8000/api"; // Android Emulator
// const BASE_URL = 'http://192.168.1.x:8000/api'; // Device fisik, ganti IP sesuai komputer kamu

const request = async (endpoint, method = "GET", body = null) => {
  const token = await AsyncStorage.getItem("auth_token");
  console.log("=== REQUEST ===");
  console.log("Endpoint:", endpoint);
  console.log("Token:", token);

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const config = {
    method,
    headers,
    ...(body && { body: JSON.stringify(body) }),
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || "Request gagal");
  }

  return json;
};

export const authAPI = {
  login: (email, password) => request("/login", "POST", { email, password }),
  register: (name, email, password) =>
    request("/register", "POST", { name, email, password }),
  logout: () => request("/logout", "POST"),
  me: () => request("/me"),
};

export const productAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products?${query}`);
  },
  getById: (id) => request(`/products/${id}`),
};

export const cartAPI = {
  getCart: () => request("/cart"),
  addItem: (product_id, quantity) =>
    request("/cart", "POST", { product_id, quantity }),
  updateItem: (id, quantity) => request(`/cart/${id}`, "PUT", { quantity }),
  removeItem: (id) => request(`/cart/${id}`, "DELETE"),
};

export const orderAPI = {
  getOrders: () => request("/orders"),
  getById: (id) => request(`/orders/${id}`),
  createOrder: (data) => request("/orders", "POST", data),
};

export const notificationAPI = {
  getAll: () => request("/notifications"),
  markRead: (id) => request(`/notifications/${id}/read`, "PUT"),
  markAllRead: () => request("/notifications/read-all", "PUT"),
};
