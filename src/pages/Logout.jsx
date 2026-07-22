import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {

    const navigate = useNavigate();

    useEffect(() => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        alert("Logged Out Successfully");

        navigate("/login");

    }, [navigate]);

    return null;

}

export default Logout;