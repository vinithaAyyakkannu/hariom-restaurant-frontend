import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./WaiterLogin.css";

function WaiterLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const login = async (e) => {

        e.preventDefault();

        if (email === "" || password === "") {

            alert("Please enter Email and Password");

            return;
        }

        try {

            setLoading(true);

            const response = await axios.post(

                "https://hariom-restaurant-backend-3.onrender.com/api/waiters/login",

                {
                    email,
                    password
                }

            );

            localStorage.setItem(
                "waiter",
                JSON.stringify(response.data)
            );

            alert("Login Successful");

            navigate("/waiter-dashboard");

        }

        catch (error) {

            alert("Invalid Email or Password");

        }

        finally {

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
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                    />

                    <button type="submit">

                        {
                            loading
                            ?
                            "Logging..."
                            :
                            "Login"
                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default WaiterLogin;