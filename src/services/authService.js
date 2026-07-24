import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/auth";

export const login = (data) => {
    return axios.post(`${API}/login`, data);
};