import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import OrderNotification from "../components/OrderNotification";
import OrderDetailsModal from "../components/OrderDetailsModal";

import {
    getOrders,
    updateOrderStatus,
    deleteOrder
} from "../services/orderService";

import { getOrderItems } from "../services/orderItemService";

import "./Order.css";

function OrderManagement() {

    const [orders, setOrders] = useState([]);

    const [selectedOrder, setSelectedOrder] = useState(null);

    const [selectedItems, setSelectedItems] = useState([]);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            const response = await getOrders();

            setOrders(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const changeStatus = async (id, status) => {

        try {

            await updateOrderStatus(id, status);

            loadOrders();

        } catch (error) {

            console.log(error);

        }

    };

    const removeOrder = async (id) => {

        if (window.confirm("Delete this order?")) {

            try {

                await deleteOrder(id);

                loadOrders();

            } catch (error) {

                console.log(error);

            }

        }

    };

    const handleView = async (orderId) => {

        try {

            const order = orders.find(o => o.id === orderId);

            const response = await getOrderItems(orderId);

            setSelectedOrder(order);

            setSelectedItems(response.data);

            setShowModal(true);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="dashboard">

            <OrderNotification onNewOrder={loadOrders} />

            <Sidebar />

            <div className="dashboard-content">

                <Topbar />

                <div className="order-page">

                    <h2>Customer Orders</h2>

                    <div className="order-table-wrapper">

<table className="order-table">

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Customer</th>

                                <th>Table</th>

                                <th>Total</th>

                                <th>Status</th>

                                <th>Change Status</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                orders.map((order) => (

                                    <tr key={order.id}>

                                        <td>{order.id}</td>

                                        <td>{order.customerName}</td>

                                        <td>{order.tableNumber}</td>

                                        <td>₹ {order.totalAmount}</td>

                                        <td>{order.status}</td>

                                        <td>

                                            <select
                                                value={order.status}
                                                onChange={(e) =>
                                                    changeStatus(order.id, e.target.value)
                                                }
                                            >

                                                <option value="PENDING">Pending</option>

                                                <option value="ACCEPTED">Accepted</option>

                                                <option value="PREPARING">Preparing</option>

                                                <option value="READY">Ready</option>

                                                <option value="DELIVERED">Delivered</option>

                                            </select>

                                        </td>

                                        <td>

                                            <button
                                                className="view-btn"
                                                onClick={() => handleView(order.id)}
                                            >
                                                👁 View
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => removeOrder(order.id)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>
                    </div>

                </div>

            </div>

            {

                showModal &&

                <OrderDetailsModal

                    order={selectedOrder}

                    items={selectedItems}

                    onClose={() => setShowModal(false)}

                />

            }

        </div>

    );

}

export default OrderManagement;