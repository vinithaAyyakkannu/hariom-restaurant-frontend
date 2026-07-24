import axios from "axios";

const API_URL = "https://hariom-restaurant-backend-3.onrender.com/api/users";

export const getUsers = () => {
    return axios.get(API_URL);
};

export const getUser = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

export const saveUser = (user) => {
    return axios.post(API_URL, user);
};

export const updateUser = (id, user) => {
    return axios.put(`${API_URL}/${id}`, user);
};

export const deleteUser = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

export const changeStatus = (id, active) => {
    return axios.put(
        `${API_URL}/${id}/status?active=${active}`
    );
};