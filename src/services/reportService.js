import axios from "axios";

const API = "https://hariom-restaurant-backend-3.onrender.com/api/reports";

export const getSalesReport = (filter, from, to) => {

    return axios.get(API + "/sales", {

        params: {

            filter,
            from,
            to

        },

        headers: {

            Authorization:
                "Bearer " + localStorage.getItem("token")

        }

    });

};