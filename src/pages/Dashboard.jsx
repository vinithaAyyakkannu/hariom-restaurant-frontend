import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import OrderNotification from "../components/OrderNotification";

import { getDashboard } from "../services/dashboardService";
import { getRecentOrders } from "../services/orderService";

import {
    FaShoppingCart,
    FaClock,
    FaUtensils,
    FaCheckCircle,
    FaMoneyBillWave,
    FaFileInvoiceDollar,
    FaCreditCard,
    FaTruck,
    FaPlus,
    FaChartBar,
    FaListAlt,
    FaChair
} from "react-icons/fa";

import "./Dashboard.css";


function Dashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({

        totalOrders: 0,
        pendingOrders: 0,
        preparingOrders: 0,
        readyOrders: 0,
        deliveredOrders: 0,
        todaySales: 0,
        totalBills: 0,
        totalPayments: 0

    });

    const [recentOrders, setRecentOrders] = useState([]);

    useEffect(() => {

        loadDashboard();

        loadRecentOrders();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboard();

            setDashboard(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadRecentOrders = async () => {

        try {

            const response = await getRecentOrders();

            setRecentOrders(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="dashboard">

            <OrderNotification onNewOrder={loadDashboard} />

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="dashboard-body">

                    <div className="dashboard-header">

                        <div>

                            <h1>

                                🍽 Hari Om Dosa Dashboard

                            </h1>

                            <p>

                                Welcome back, Admin

                            </p>

                        </div>

                    </div>

                    {/* Cards */}

                    <div className="dashboard-cards">

                        <div className="dashboard-card blue">

                            <FaShoppingCart className="card-icon"/>

                            <div>

                                <h5>Total Orders</h5>

                                <h2>{dashboard.totalOrders}</h2>

                            </div>

                        </div>

                        <div className="dashboard-card orange">

                            <FaClock className="card-icon"/>

                            <div>

                                <h5>Pending</h5>

                                <h2>{dashboard.pendingOrders}</h2>

                            </div>

                        </div>

                        <div className="dashboard-card purple">

                            <FaUtensils className="card-icon"/>

                            <div>

                                <h5>Preparing</h5>

                                <h2>{dashboard.preparingOrders}</h2>

                            </div>

                        </div>

                        <div className="dashboard-card green">

                            <FaCheckCircle className="card-icon"/>

                            <div>

                                <h5>Ready</h5>

                                <h2>{dashboard.readyOrders}</h2>

                            </div>

                        </div>

                        <div className="dashboard-card red">

                            <FaTruck className="card-icon"/>

                            <div>

                                <h5>Delivered</h5>

                                <h2>{dashboard.deliveredOrders}</h2>

                            </div>

                        </div>

                        <div className="dashboard-card yellow">

                            <FaMoneyBillWave className="card-icon"/>

                            <div>

                                <h5>Today's Sales</h5>

                                <h2>

                                    ₹ {dashboard.todaySales}

                                </h2>

                            </div>

                        </div>

                        <div className="dashboard-card cyan">

                            <FaFileInvoiceDollar className="card-icon"/>

                            <div>

                                <h5>Total Bills</h5>

                                <h2>{dashboard.totalBills}</h2>

                            </div>

                        </div>

                        <div className="dashboard-card pink">

                            <FaCreditCard className="card-icon"/>

                            <div>

                                <h5>Payments</h5>

                                <h2>{dashboard.totalPayments}</h2>

                            </div>

                        </div>

                    </div>

                    {/* Quick Actions */}

                    <div className="quick-actions">

                        <button onClick={() => navigate("/menu-management")}>

                            <FaPlus/>

                            Add Menu

                        </button>

                        <button onClick={() => navigate("/categories")}>

                            <FaListAlt/>

                            Categories

                        </button>

                        <button onClick={() => navigate("/tables")}>

                            <FaChair/>

                            Tables

                        </button>

                        <button onClick={() => navigate("/reports")}>

                            <FaChartBar/>

                            Reports

                        </button>

                    </div>

                    {/* Recent Orders */}

                    <div className="recent-orders">

                        <div className="table-header">

                            <h2>

                                Recent Orders

                            </h2>

                        </div>

                        <table className="recent-table">

                            <thead>

                                <tr>

                                    <th>Order ID</th>

                                    <th>Customer</th>

                                    <th>Table</th>

                                    <th>Total</th>

                                    <th>Status</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    recentOrders.length === 0 ?

                                    (

                                        <tr>

                                            <td
                                                colSpan="5"
                                                className="empty"
                                            >

                                                No Recent Orders

                                            </td>

                                        </tr>

                                    )

                                    :

                                    recentOrders.map(order => (

                                        <tr key={order.id}>

                                            <td>

                                                #{order.id}

                                            </td>

                                            <td>

                                                {order.customerName}

                                            </td>

                                            <td>

                                                Table {order.tableNumber}

                                            </td>

                                            <td>

                                                ₹ {order.totalAmount}

                                            </td>

                                            <td>

                                                <span
                                                    className={`status ${order.status}`}
                                                >

                                                    {order.status}

                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;