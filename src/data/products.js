export const categories = [
  { name: "Wanita", icon: "user" },
  { name: "Pria", icon: "user" },
  { name: "Unisex", icon: "users" },
  { name: "Hadiah", icon: "gift" },
];

export const allProducts = [
  // ================= WANITA =================
  {
    id: "1",
    name: "Noir de Nuit",
    type: "Parfum",
    price: "Rp 145.000",
    image: {
      uri: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: true,
    description:
      "Noir de Nuit adalah parfum yang misterius dan sensual, dibuka dengan aroma kopi yang kaya dan lada merah muda yang pedas. Jantungnya mekar dengan bunga melati dan bunga jeruk, sebelum mengendap di dasar vanila yang hangat, patchouli, dan cedarwood. Sempurna untuk malam yang tak terlupakan.",
    rating: 4.8,
    reviews: [
      {
        id: "r1",
        user: "Aulia R.",
        rating: 5,
        comment: "Wanginya mewah dan tahan lama banget! Suka sekali.",
      },
    ],
  },
  {
    id: "2",
    name: "Fleur d'Or",
    type: "Parfum",
    price: "Rp 95.000",
    image: {
      uri: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    },
    category: "Wanita",
    isNew: true,
    description:
      "Fleur d'Or adalah aroma bunga yang cerah dan elegan. Dibuka dengan aroma bergamot yang segar, diikuti oleh jantung bunga mawar dan peony yang lembut. Aroma dasar musk putih memberikan sentuhan akhir yang bersih dan feminin.",
    rating: 4.6,
    reviews: [
      {
        id: "r2",
        user: "Citra D.",
        rating: 4,
        comment: "Aromanya feminin dan segar, cocok untuk dipakai sehari-hari.",
      },
    ],
  },
  {
    id: "5",
    name: "Éclat d'Or",
    type: "Eau de Parfum",
    price: "Rp 120.000",
    image: {
      uri: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80",
    },
    category: "Wanita",
    isNew: true,
  },
  {
    id: "6",
    name: "Brise Marine",
    type: "Eau de Toilette",
    price: "Rp 85.000",
    image: {
      uri: "https://images.unsplash.com/photo-1585218334450-afcf929da36e?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: true,
  },
  {
    id: "7",
    name: "Rose Impériale",
    type: "Parfum",
    price: "Rp 150.000",
    image: {
      uri: "https://images.unsplash.com/photo-1594125311687-3b1b3eafa9f4?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: true,
  },
  {
    id: "8",
    name: "Santal Royal",
    type: "Extrait de Parfum",
    price: "Rp 130.000",
    image: {
      uri: "https://images.unsplash.com/photo-1615160460366-2c9a41771b51?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: true,
  },
  {
    id: "3",
    name: "Ambre Mystique",
    type: "Parfum",
    price: "Rp 110.000",
    image: {
      // Diganti dari gambar sepatu
      uri: "https://images.unsplash.com/photo-1615160460524-432433ba1b8f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: false,
  },
  {
    id: "4",
    name: "Vent de Liberté",
    type: "Parfum",
    price: "Rp 105.000",
    image: {
      uri: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
    },
    category: "Wanita",
    isNew: false,
  },
  {
    id: "22",
    name: "Jardin Secret",
    type: "Eau de Parfum",
    price: "Rp 95.000",
    image: {
      uri: "https://images.unsplash.com/photo-1622618991746-fe6004db3a47?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: false,
  },
  {
    id: "23",
    name: "Poudre d'Iris",
    type: "Parfum",
    price: "Rp 75.000",
    image: {
      uri: "https://images.unsplash.com/photo-1585218356022-6a53145f56f6?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Wanita",
    isNew: false,
  },

  // ================= PRIA =================
  {
    id: "11",
    name: "Bois Intense",
    type: "Eau de Parfum",
    price: "Rp 135.000", // Diganti dari gambar yang sama dengan ID 7
    image: {
      uri: "https://images.unsplash.com/photo-1708486855543-6010a133280f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: true,
  },
  {
    id: "12",
    name: "Cuir Sombre",
    type: "Parfum",
    price: "Rp 150.000", // Diganti dari gambar yang sama dengan ID 8
    image: {
      uri: "https://images.unsplash.com/photo-1680607622631-1e243ddd6782?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: true,
  },
  {
    id: "13",
    name: "Vétiver Fumé",
    type: "Eau de Toilette",
    price: "Rp 90.000", // Diganti dari gambar sepatu
    image: {
      uri: "https://images.unsplash.com/photo-1523293182-7C5983b59850?auto=format&fit=crop&w=800&q=80",
    },
    category: "Pria",
    isNew: false,
  },
  {
    id: "15",
    name: "Océan Noir",
    type: "Parfum",
    price: "Rp 145.000", // Diganti dari gambar yang sama dengan ID 1
    image: {
      uri: "https://images.unsplash.com/photo-1610461888750-10bfc601b874?auto=format&fit=crop&w=800&q=80",
    },
    category: "Pria",
    isNew: true,
  },
  {
    id: "16",
    name: "Terre Épicée",
    type: "Eau de Parfum",
    price: "Rp 120.000", // Diganti dari gambar yang sama dengan ID 2
    image: {
      uri: "https://images.unsplash.com/photo-1664198891866-8a35b73bb95f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: true,
  },
  {
    id: "17",
    name: "Fougère Royale",
    type: "Eau de Toilette",
    price: "Rp 100.000", // Diganti dari gambar yang sama dengan ID 5
    image: {
      uri: "https://images.unsplash.com/photo-1664198891866-8a35b73bb95f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: true,
  },
  {
    id: "18",
    name: "Acqua Fresca",
    type: "Eau de Cologne",
    price: "Rp 85.000", // Diganti dari gambar yang sama dengan ID 6
    image: {
      uri: "https://images.unsplash.com/photo-1664198891866-8a35b73bb95f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: true,
  },
  {
    id: "19",
    name: "Tabac Vanille",
    type: "Parfum",
    price: "Rp 150.000", // Diganti dari gambar sepatu
    image: {
      uri: "https://images.unsplash.com/photo-1664198891866-8a35b73bb95f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: false,
  },
  {
    id: "20",
    name: "Gingembre Impérial",
    type: "Eau de Parfum",
    price: "Rp 130.000", // Diganti dari gambar yang sama dengan ID 4
    image: {
      uri: "https://images.unsplash.com/photo-1664198891866-8a35b73bb95f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: false,
  },
  {
    id: "21",
    name: "Lavande Sauvage",
    type: "Eau de Toilette",
    price: "Rp 95.000", // Diganti dari gambar yang sama dengan ID 8
    image: {
      uri: "https://images.unsplash.com/photo-1664198891866-8a35b73bb95f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Pria",
    isNew: false,
  },

  // ================= UNISEX =================
  {
    id: "9",
    name: "Citrus Rêverie",
    type: "Eau de Cologne",
    price: "Rp 75.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: true,
  },
  {
    id: "10",
    name: "Lune Argentée",
    type: "Eau de Parfum",
    price: "Rp 110.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: false,
  },
  {
    id: "U1",
    name: "Oud & Bergamote",
    type: "Parfum",
    price: "Rp 140.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: true,
  },
  {
    id: "U2",
    name: "Thé Vert & Jasmin",
    type: "Eau de Parfum",
    price: "Rp 110.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: true,
  },
  {
    id: "U3",
    name: "Figue & Cèdre",
    type: "Eau de Toilette",
    price: "Rp 95.000", // Diganti dari gambar sepatu
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: true,
  },
  {
    id: "U4",
    name: "Poivre Noir",
    type: "Parfum",
    price: "Rp 130.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: true,
  },
  {
    id: "U5",
    name: "Musc Blanc",
    type: "Eau de Parfum",
    price: "Rp 120.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: true,
  },
  {
    id: "U6",
    name: "Patchouli Intense",
    type: "Parfum",
    price: "Rp 150.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: false,
  },
  {
    id: "U7",
    name: "Ambre & Épices",
    type: "Eau de Parfum",
    price: "Rp 130.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: false,
  },
  {
    id: "U8",
    name: "Fleur de Sel",
    type: "Eau de Toilette",
    price: "Rp 80.000",
    image: {
      uri: "https://images.unsplash.com/photo-1638295916768-459f6cf440bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Unisex",
    isNew: false,
  },

  // ================= HADIAH =================
  {
    id: "14",
    name: "Discovery Set",
    type: "Gift Set",
    price: "Rp 150.000", // Diganti dari gambar yang sama dengan ID 8
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: true,
  },
  {
    id: "H1",
    name: "Le Coffret Classique",
    type: "Gift Set",
    price: "Rp 145.000", // Diganti dari gambar sepatu
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: true,
  },
  {
    id: "H2",
    name: "Trio de Voyage",
    type: "Travel Set",
    price: "Rp 90.000", // Diganti dari gambar yang sama dengan ID 4
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: true,
  },
  {
    id: "H3",
    name: "Bougie Parfumée Set",
    type: "Candle Set",
    price: "Rp 100.000", // Diganti dari gambar yang sama dengan ID 1
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: true,
  },
  {
    id: "H4",
    name: "Pour Homme Set",
    type: "Men's Gift Set",
    price: "Rp 135.000", // Diganti dari gambar yang sama dengan ID 5
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: true,
  },
  {
    id: "H5",
    name: "Pour Femme Set",
    type: "Women's Gift Set",
    price: "Rp 125.000", // Diganti dari gambar yang sama dengan ID 9
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: true,
  },
  {
    id: "H6",
    name: "Miniature Collection",
    type: "Gift Set",
    price: "Rp 75.000", // Diganti dari gambar yang sama dengan ID 2
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: false,
  },
  {
    id: "H7",
    name: "Scented Body Lotion",
    type: "Body Care",
    price: "Rp 80.000", // Diganti dari gambar yang sama dengan ID 6
    image: {
      uri: "https://images.unsplash.com/photo-1709660628819-c8f1cb5d818b?q=80&w=728&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    category: "Hadiah",
    isNew: false,
  },
];
