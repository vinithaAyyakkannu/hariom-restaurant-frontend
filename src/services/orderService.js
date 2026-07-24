import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/orders";

// Get all orders
export const getOrders = () => {
    return axios.get(API);
};

// Place new order
export const placeOrder = (order) => {
    return axios.post(API, order);
};

// Get running order
export const getRunningOrder = (tableNumber) => {
    return axios.get(`${API}/table/${tableNumber}`);
};

// Add items to existing order
export const addItemsToOrder = (orderId, order) => {
    return axios.post(`${API}/${orderId}/items`, order);
};

// Update order status
export const updateOrderStatus = (id, status) => {
    return axios.put(`${API}/${id}/${status}`);
};

// Delete order
export const deleteOrder = (id) => {
    return axios.delete(`${API}/${id}`);
};

// Recent orders
export const getRecentOrders = () => {
    return axios.get(`${API}/recent`);
};