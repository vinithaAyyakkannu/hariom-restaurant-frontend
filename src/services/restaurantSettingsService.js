import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/settings";

export const getRestaurantSettings = () => {
    return axios.get(API);
};