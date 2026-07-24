import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/bills";

export const getBills = () => axios.get(API);

export const deleteBill = (id) =>
    axios.delete(`${API}/${id}`);