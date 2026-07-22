import "./OrderDetailsModal.css";

function OrderDetailsModal({

    order,

    items = [],

    onClose

}) {

    if (!order) return null;

    return (

        <div className="modal-overlay">

            <div className="modal-box">

                <h2>🍽 Order #{order.id}</h2>

                <p><strong>Customer :</strong> {order.customerName}</p>

                <p><strong>Table :</strong> {order.tableNumber}</p>

                <p><strong>Status :</strong> {order.status}</p>

                <hr />

                <table>

                    <thead>

                        <tr>

                            <th>Item</th>

                            <th>Qty</th>

                            <th>Amount</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            items.length > 0 ?

                            items.map(item => (

                                <tr key={item.id}>

                                    <td>{item.menuName}</td>

                                    <td>{item.quantity}</td>

                                    <td>

                                        ₹ {item.price * item.quantity}

                                    </td>

                                </tr>

                            ))

                            :

                            <tr>

                                <td colSpan="3">

                                    No Items Found

                                </td>

                            </tr>

                        }

                    </tbody>

                </table>

                <hr />

                <h3>

                    Total Amount : ₹ {order.totalAmount}

                </h3>

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>

        </div>

    );

}

export default OrderDetailsModal;