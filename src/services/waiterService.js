import axios from "axios";

const API = "http://localhost:8080/api/orders";
const ITEM_API = "http://localhost:8080/api/order-items";

export const getOrders = () =>
    axios.get(API);

export const getOrder = (id) =>
    axios.get(`${API}/${id}`);

export const updateStatus = (id, status) =>
    axios.put(`${API}/${id}/${status}`);

export const getOrderItems = (orderId) =>
    axios.get(`${ITEM_API}/${orderId}`);