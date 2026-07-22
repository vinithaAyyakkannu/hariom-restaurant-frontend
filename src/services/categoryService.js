import api from "./api";

export const getCategories = () => api.get("/categories");

export const addCategory = (category) =>
    api.post("/categories", category);

export const updateCategory = (id, category) =>
    api.put(`/categories/${id}`, category);

export const deleteCategory = (id) =>
    api.delete(`/categories/${id}`);