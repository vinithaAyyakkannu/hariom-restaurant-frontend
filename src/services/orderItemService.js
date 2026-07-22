import axios from "axios";

const API = "http://localhost:8080/api/order-items";

export const getOrderItems = (orderId) => {

    return axios.get(API + "/" + orderId);

};