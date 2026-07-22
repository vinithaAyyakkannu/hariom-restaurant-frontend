import axios from "axios";

const API = "http://localhost:8080/api/dashboard";

export const getDashboard = () => {
    return axios.get(API);
};