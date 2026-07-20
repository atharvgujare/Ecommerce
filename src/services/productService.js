import api from "./api";

// Get All Products
export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// Get Product By Id
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Get Categories
export const getCategories = async () => {
  const response = await api.get("/products/category-list");
  return response.data;
};

// Get Products By Category
export const getProductsByCategory = async (category) => {
  const response = await api.get(`/products/category/${category}`);
  return response.data;
};