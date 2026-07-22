import axios from "axios";

const API = "http://localhost:8080/api/settings";

export const getRestaurantSettings = () => {
    return axios.get(API);
};