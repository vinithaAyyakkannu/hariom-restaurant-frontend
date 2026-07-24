import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/settings";

export const getSettings = () => axios.get(API);

export const saveSettings = (settings) =>
    axios.post(API, settings);