import axios from "axios";

const API_URL = "https://hariom-restaurant-backend-3.onrender.com/api/feedback";

export const getFeedbacks = () => axios.get(API_URL);

export const addFeedback = (feedback) =>
    axios.post(API_URL, feedback);

export const deleteFeedback = (id) =>
    axios.delete(`${API_URL}/${id}`);