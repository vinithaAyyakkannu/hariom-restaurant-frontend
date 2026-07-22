import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./Sidebar.css";

function Sidebar() {

    const [open, setOpen] = useState(false);

    const closeSidebar = () => {
        if (window.innerWidth <= 768) {
            setOpen(false);
        }
    };

    return (
        <>

            <button
                className="menu-btn"
                onClick={() => setOpen(!open)}
            >
                ☰
            </button>

            <div className={`sidebar ${open ? "show" : ""}`}>

                <h2>🍽 Hari Om Dosa</h2>

                <ul>

                    <li>
                        <NavLink
                            to="/dashboard"
                            onClick={closeSidebar}
                        >
                            🏠 Dashboard
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/categories"
                            onClick={closeSidebar}
                        >
                            📂 Categories
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/menu-management"
                            onClick={closeSidebar}
                        >
                            🍛 Menu
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/tables"
                            onClick={closeSidebar}
                        >
                            🪑 Tables
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/orders"
                            onClick={closeSidebar}
                        >
                            📝 Orders
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/bills"
                            onClick={closeSidebar}
                        >
                            🧾 Bills
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/payments"
                            onClick={closeSidebar}
                        >
                            💳 Payments
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/feedbacks"
                            onClick={closeSidebar}
                        >
                            ⭐ Feedback
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/reports"
                            onClick={closeSidebar}
                        >
                            📊 Reports
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/admin/users"
                            onClick={closeSidebar}
                        >
                            👥 User Management
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/settings"
                            onClick={closeSidebar}
                        >
                            ⚙ Restaurant Settings
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/"
                            onClick={closeSidebar}
                        >
                            🚪 Logout
                        </NavLink>
                    </li>

                </ul>

            </div>

        </>
    );
}

export default Sidebar;