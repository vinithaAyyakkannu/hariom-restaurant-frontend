import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUserShield, FaUser, FaLock } from "react-icons/fa";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        if (username.trim() === "") {

            alert("Please enter Username");

            return;

        }

        if (password.trim() === "") {

            alert("Please enter Password");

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

            if (response.data.role !== "ADMIN") {

                alert("Only Admin can login here.");

                return;

            }

            localStorage.setItem("user", JSON.stringify(response.data));
            localStorage.setItem("username", response.data.username);
            localStorage.setItem("role", response.data.role);

            alert("Welcome Admin!");

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert("Invalid Username or Password");

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">

                    <FaUserShield />

                </div>

                <h2>Admin Login</h2>

                <p>HariOm Restaurant Management System</p>

                <form onSubmit={handleLogin}>

                    <div className="input-group">

                        <FaUser className="input-icon" />

                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e)=>setUsername(e.target.value)}
                        />

                    </div>

                    <div className="input-group">

                        <FaLock className="input-icon" />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                        />

                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >

                        {loading ? "Logging in..." : "Admin Login"}

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;