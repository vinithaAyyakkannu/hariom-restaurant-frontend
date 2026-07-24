import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/dashboard";

export const getDashboard = () => {
    return axios.get(API);
};