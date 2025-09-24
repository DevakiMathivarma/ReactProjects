import axios from "axios";

const API_BASE = "https://fakestoreapi.com"; // example public API

const MOCK_PRODUCTS = [
  {
    id: 1,
    title: "Heritage Leather Bag",
    price: 129.0,
    description: "Handcrafted leather travel bag.",
    category: "bags",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200",
    rating: { rate: 4.7, count: 124 }
  },
  {
    id: 2,
    title: "Canvas Weekender",
    price: 89.0,
    description: "Sturdy canvas weekender bag.",
    category: "bags",
    image: "https://images.unsplash.com/photo-1525286116112-b59af11adad1?q=80&w=1200",
    rating: { rate: 4.3, count: 60 }
  }
];

export async function fetchProducts() {
  try {
    const res = await axios.get(`${API_BASE}/products`);
    return { ok: true, data: res.data };
  } catch (err) {
    console.warn("fetchProducts fallback to mock", err?.message || err);
    return { ok: true, data: MOCK_PRODUCTS, source: "mock" };
  }
}

export async function fetchProductById(id) {
  try {
    const res = await axios.get(`${API_BASE}/products/${id}`);
    return { ok: true, data: res.data };
  } catch (err) {
    console.warn("fetchProductById fallback", err?.message || err);
    const found = MOCK_PRODUCTS.find((p) => String(p.id) === String(id)) || { ...MOCK_PRODUCTS[0], id };
    return { ok: true, data: found, source: "mock" };
  }
}
