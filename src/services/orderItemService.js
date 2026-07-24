import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/order-items";

export const getOrderItems = (orderId) => {

    return axios.get(API + "/" + orderId);

};