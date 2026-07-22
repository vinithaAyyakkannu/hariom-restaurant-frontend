import axios from "axios";

const API = "http://localhost:8080/api/bills";

export const getBills = () => axios.get(API);

export const deleteBill = (id) =>
    axios.delete(`${API}/${id}`);