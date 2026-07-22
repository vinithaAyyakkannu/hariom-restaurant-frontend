import axios from "axios";

const API = "http://localhost:8080/api/settings";

export const getSettings = () => axios.get(API);

export const saveSettings = (settings) =>
    axios.post(API, settings);