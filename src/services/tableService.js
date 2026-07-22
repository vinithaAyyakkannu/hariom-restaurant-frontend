import api from "./api";

export const getTables = () =>
    api.get("/tables");

export const getTableById = (id) =>
    api.get(`/tables/${id}`);

export const addTable = (table) =>
    api.post("/tables", table);

export const updateTable = (id, table) =>
    api.put(`/tables/${id}`, table);

export const deleteTable = (id) =>
    api.delete(`/tables/${id}`);

export const occupyTable = (tableNumber, orderId) =>
    api.put(`/tables/${tableNumber}/occupy/${orderId}`);

export const freeTable = (tableNumber) =>
    api.put(`/tables/${tableNumber}/free`);

export const changeTable = (oldTable, newTable) =>
    api.put(`/tables/${oldTable}/change/${newTable}`);

export const getRunningTables = () =>
    api.get("/tables/running");