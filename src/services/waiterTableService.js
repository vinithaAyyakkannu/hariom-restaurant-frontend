import axios from "axios";

const API = "http://localhost:8080/api/tables";

// Get all table status
export const getTableStatus = () => {
    return axios.get(`${API}/status`);
};

// Get running tables
export const getRunningTables = () => {
    return axios.get(API);
};

// Free a table
export const freeTable = (tableNumber) => {
    return axios.put(`${API}/${tableNumber}/free`);
};

// Change table
export const changeTable = (oldTable, newTable) => {
    return axios.put(`${API}/${oldTable}/change/${newTable}`);
};