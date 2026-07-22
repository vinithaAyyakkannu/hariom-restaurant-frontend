import api from "./api";

export const getMenus = () =>
    api.get("/menu");

export const addMenu = (menu) =>
    api.post("/menu", menu);

export const updateMenu = (id, menu) =>
    api.put(`/menu/${id}`, menu);

export const deleteMenu = (id) =>
    api.delete(`/menu/${id}`);