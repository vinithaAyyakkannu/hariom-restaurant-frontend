import { useEffect, useState } from "react";
import { useRef } from "react";
import WaiterNavbar from "../components/WaiterNavbar";
import {
    getOrders,
    updateStatus,
    getOrderItems
} from "../services/waiterService";
import {freeTable} from "../services/waiterTableService";
import "./WaiterDashboard.css";

function WaiterDashboard() {
    const [notification,setNotification]=useState("");
    
const audioRef=useRef(
    new Audio("/sounds/notification.mp3")
);

    const [orders, setOrders] = useState([]);
    const [orderItems, setOrderItems] = useState({});
    const pending = orders.filter(order => order.status === "PENDING").length;
    const preparing = orders.filter(order => order.status === "PREPARING").length;
    const ready = orders.filter(order => order.status === "READY").length;
    const delivered = orders.filter(order => order.status === "DELIVERED").length;
    useEffect(() => {

    loadOrders();

    const timer = setInterval(() => {

        loadOrders();

    }, 3000);

    return () => clearInterval(timer);

}, []);

    const loadOrders = async () => {

    try {

        const response = await getOrders();

        const orderList = response.data;

        // Play notification if a new order arrives
        if (orders.length > 0 && orderList.length > orders.length) {

            audioRef.current.play();

            setNotification("🔔 New Order Received");

            setTimeout(() => {

                setNotification("");

            }, 4000);

        }

        setOrders(orderList);

        const itemsMap = {};

        for (const order of orderList) {

            const res = await getOrderItems(order.id);

            itemsMap[order.id] = res.data;

        }

        setOrderItems(itemsMap);

    }

    catch (error) {

        console.log(error);

    }

};
    const changeStatus = async (id, status) => {

        try {

            await updateStatus(id, status);

            loadOrders();

        }

        catch (error) {

            console.log(error);

        }

    };
    const confirmPayment = async(id)=>{

    try{

        alert("Payment Confirmed");

    }

    catch(error){

        console.log(error);

    }

};
 const printBill = (orderId) => {
    window.open(`/waiter/bill/${orderId}`, "_blank");
};

const freeRestaurantTable = async (tableNo) => {

    if (!window.confirm("Free this table?")) return;

    try {

        await freeTable(tableNo);

        alert("Table Freed Successfully");

        loadOrders();

    } catch (error) {

        console.log(error);

        alert("Unable to free table");

    }

};
    
    return (

        <>

            <WaiterNavbar />

            <div className="waiter-container">
            {

               notification &&
                <div className="notification">

               {notification}

             </div>
            }
                <h1 className="page-title">
                    🍽 Waiter Dashboard
                </h1>

                <div className="stats">

                    <div className="stat-card pending-card">
                        <h2>{pending}</h2>
                        <p>Pending Orders</p>
                    </div>

                    <div className="stat-card preparing-card">
                        <h2>{preparing}</h2>
                        <p>Preparing</p>
                    </div>

                    <div className="stat-card ready-card">
                        <h2>{ready}</h2>
                        <p>Ready Orders</p>
                    </div>

                    <div className="stat-card delivered-card">
                        <h2>{delivered}</h2>
                        <p>Delivered</p>
                    </div>

                </div>
                <h2 className="section-title">
                    Today's Orders
                </h2>

                <div className="order-grid">

                    {

                        orders.length === 0 ?

                            <h2>No Orders Available</h2>

                            :

                            orders.map(order => (

                                <div
    className={
        order.status === "PENDING"
            ? "order-card new-order"
            : "order-card"
    }
    key={order.id}
>

                                    <div className="card-header">

                                        <h3>

                                            🍽 Order #{order.id}

                                        </h3>

                                        <span className={"status-badge " + order.status}>

                                            {order.status}

                                        </span>

                                    </div>

                                    <div className="customer-info">

                                        <div className="avatar">

                                            👤

                                        </div>

                                        <div>

                                            <h4>{order.customerName}</h4>

                                            <p>

                                                Table No : {order.tableNumber}

                                            </p>

                                        </div>

                                    </div>

                                    <div className="bill-box">

                                        <div>

                                            <small>Total Amount</small>

                                            <h2>

                                                ₹ {order.totalAmount}

                                            </h2>

                                        </div>

                                        <div className="table-badge">

                                            Table {order.tableNumber}

                                        </div>

                                    </div>

                                    {/* Ordered Items */}

                                    <div className="items-box">

                                        <h4>Ordered Items</h4>

                                        {

                                            orderItems[order.id]?.map(item => (

                                                <div
                                                    className="item-row"
                                                    key={item.id}
                                                >

                                                    <span>

                                                        🍽 {item.menuName}

                                                    </span>

                                                    <span>

                                                        x {item.quantity}

                                                    </span>

                                                </div>

                                            ))

                                        }

                                    </div>

                                    <div className="button-group">

                                        {

                                            order.status === "PENDING" &&

                                            <button
                                                className="accept-btn"
                                                onClick={() =>
                                                    changeStatus(order.id, "PREPARING")
                                                }
                                            >

                                                ✅ Accept Order

                                            </button>

                                        }

                                        {

                                            order.status === "PREPARING" &&

                                            <button
                                                className="ready-btn"
                                                onClick={() =>
                                                    changeStatus(order.id, "READY")
                                                }
                                            >

                                                🍳 Mark Ready

                                            </button>

                                        }

                                        {

                                            order.status === "READY" &&

                                            <button
                                                className="serve-btn"
                                                onClick={() =>
                                                    changeStatus(order.id, "DELIVERED")
                                                }
                                            >

                                                🍽 Serve Customer

                                            </button>

                                        }

                                        {
order.status==="DELIVERED" && (

<div className="completed-actions">

<button
className="payment-btn"
onClick={() => confirmPayment(order.id)}
>
💳 Confirm Payment
</button>

<button
className="print-btn"
onClick={() => printBill(order.id)}
>
🖨 Print Bill
</button>

<button
className="free-btn"
onClick={() => freeRestaurantTable(order.tableNumber)}
>
🪑 Free Table
</button>

</div>

)
}


                                    </div>

                                </div>

                            ))

                    }

                </div>
            </div>

        </>

    );

}

export default WaiterDashboard;