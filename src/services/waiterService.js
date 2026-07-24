import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/orders";
const ITEM_API = "https://hariom-restaurant-backend-3.onrender.com/api/order-items";

export const getOrders = () =>
    axios.get(API);

export const getOrder = (id) =>
    axios.get(`${API}/${id}`);

export const updateStatus = (id, status) =>
    axios.put(`${API}/${id}/${status}`);

export const getOrderItems = (orderId) =>
    axios.get(`${ITEM_API}/${orderId}`);