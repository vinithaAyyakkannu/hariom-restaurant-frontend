import axios from "axios";

const API = "http://localhost:8080/api/reports";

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