import { Link, useNavigate } from "react-router-dom";
import "./WaiterNavbar.css";

function WaiterNavbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("waiter");

        navigate("/");

    };

    return (

        <nav className="waiter-navbar">

            <div className="logo">

                🍽 HariOm Dosa

            </div>

            <ul>

                <li>

                    <Link to="/waiter-dashboard">

                        Orders

                    </Link>

                </li>
                <li>
    <Link to="/waiter">
        Waiter POS
    </Link>
</li>
                

                <li>

                    <button
                        onClick={logout}
                    >

                        Logout

                    </button>

                </li>

            </ul>

        </nav>

    );

}

export default WaiterNavbar;