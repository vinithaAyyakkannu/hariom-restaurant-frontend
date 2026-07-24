import "./CartDrawer.css";

function CartDrawer({

    open,
    onClose,
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    total,
    placeOrder,
    runningOrder

}) {

    return (

        <>

            {open && (

                <div
                    className="drawer-overlay"
                    onClick={onClose}
                ></div>

            )}

            <div className={`drawer ${open ? "open" : ""}`}>

                <div className="drawer-header">

                    <h2>
                        {runningOrder
                            ? "🛒 Add More Items"
                            : "🛒 New Order"}
                    </h2>

                    <button
                        className="close-btn"
                        onClick={onClose}
                    >
                        ✖
                    </button>

                </div>

                <div className="drawer-body">

                    {

                        cart.length === 0 ?

                            <div className="empty-cart">

                                <h3>No Items Added</h3>

                                <p>Add menu items to continue.</p>

                            </div>

                            :

                            cart.map(item => (

                                <div
                                    className="drawer-item"
                                    key={item.id}
                                >

                                    <img
                                        src={`https://hariom-restaurant-backend-3.onrender.com/uploads/${item.image}`}
                                        alt={item.name}
                                    />

                                    <div className="drawer-info">

                                        <h4>{item.name}
    <span style={{ color: "#ff6b00", marginLeft: 8 }}>
        ({item.type})
    </span>
</h4>

                                        <p>₹ {item.price}</p>

                                    </div>

                                    <div className="qty-box">

                                        <button
                                            onClick={() => decreaseQty(item.id)}
                                        >
                                            −
                                        </button>

                                        <span>
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() => increaseQty(item.id)}
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="remove-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        🗑
                                    </button>

                                </div>

                            ))

                    }

                </div>

                <div className="drawer-footer">

                    <div className="total-box">

                        <span>Total</span>

                        <h2>₹ {total}</h2>

                    </div>

                    <button
                        className="place-btn"
                        onClick={placeOrder}
                        disabled={cart.length === 0}
                    >

                        {

                            runningOrder

                                ? "Add More Items"

                                : "Place Order"

                        }

                    </button>

                </div>

            </div>

        </>

    );

}

export default CartDrawer;