import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./WaiterLogin.css";

function WaiterLogin() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const login = async (e) => {

        e.preventDefault();

        if (!username || !password) {
            alert("Please enter Username and Password");
            return;
        }

        try {

            setLoading(true);

            const response = await axios.post(
                "https://hariom-restaurant-backend-3.onrender.com/api/users/login",
                {
                    username,
                    password
                }
            );

            localStorage.setItem(
                "waiter",
                JSON.stringify(response.data)
            );

            alert("Login Successful");

            navigate("/waiter-dashboard");

        } catch (error) {

            if (error.response?.status === 401) {
                alert("Invalid Username or Password");
            } else {
                alert("Unable to connect to server");
                console.error(error);
            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="waiter-login-page">

            <div className="login-box">

                <h1>🍽 HariOm Dosa</h1>

                <h2>Waiter Login</h2>

                <form onSubmit={login}>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging..." : "Login"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default WaiterLogin;