import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "http://10.88.107.83:8000/api";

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

  register: (name, email, phone, password, password_confirmation) =>
    request("/register", "POST", {
      name,
      email,
      phone,
      password,
      password_confirmation,
    }),

  logout: () => request("/logout", "POST"),

  me: () => request("/me"),

  updateProfile: async (data) => {
    const token = await AsyncStorage.getItem("auth_token");
    const formData = new FormData();

    if (data.name) formData.append("name", data.name);
    if (data.phone) formData.append("phone", data.phone);
    if (data.photo) {
      formData.append("photo", {
        uri: data.photo,
        type: "image/jpeg",
        name: "photo.jpg",
      });
    }

    const response = await fetch(`${BASE_URL}/profile/update`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const json = await response.json();
    if (!response.ok) throw new Error(json.message || "Gagal update profil");
    return json;
  },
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
