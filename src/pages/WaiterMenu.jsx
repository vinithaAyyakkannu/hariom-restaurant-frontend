import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import WaiterNavbar from "../components/WaiterNavbar";
import CartDrawer from "../components/CartDrawer";
import ParcelPaymentModal from "../components/ParcelPaymentModal";
import { getMenus } from "../services/menuService";
import {
    placeOrder as placeOrderApi,
    getRunningOrder,
    addItemsToOrder
} from "../services/orderService";
import "./WaiterMenu.css";

function WaiterMenu() {

    const { tableNumber } = useParams();
    const isParcel = !tableNumber;
    const navigate = useNavigate();
    const [menus, setMenus] = useState([]);
    const [cart, setCart] = useState([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [selectedType, setSelectedType] = useState("Oil");
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [runningOrder, setRunningOrder] = useState(null);
    const [loading, setLoading] = useState(true);

   useEffect(() => {

    loadMenus();

    if (!isParcel) {
        checkRunningOrder();
    } else {
        setLoading(false);
    }

}, []);

    const loadMenus = async () => {
    try {

        const response = await getMenus();

        setMenus(response.data);

        const uniqueCategories = [
            "All",
            ...new Set(
                response.data.map(menu => menu.category?.name)
            )
        ];

        setCategories(uniqueCategories);

    } catch (error) {

        console.error(error);

    }
};
    const checkRunningOrder = async () => {
       if (isParcel) return;
    try {

        const response = await axios.get(
            `https://hariom-restaurant-backend-3.onrender.com/api/orders/table/${tableNumber}`
        );

        setRunningOrder(response.data);

    } catch {

        setRunningOrder(null);

    } finally {

        setLoading(false);

    }

};
    const addToCart = (menu) => {

        setCart((prevCart) => {

            const existing = prevCart.find(
                (item) => item.id === menu.id
            );

            if (existing) {

                return prevCart.map((item) =>
                    item.id === menu.id
                        ? {
                              ...item,
                              quantity: item.quantity + 1,
                          }
                        : item
                );

            }

            return [
                ...prevCart,
                {
                    ...menu,
                    quantity: 1,
                },
            ];

        });

    };

    const increaseQty = (id) => {

        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          quantity: item.quantity + 1,
                      }
                    : item
            )
        );

    };

    const decreaseQty = (id) => {

        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === id
                        ? {
                              ...item,
                              quantity: item.quantity - 1,
                          }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );

    };
    const removeItem = (id) => {

        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== id)
        );

    };

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const handlePlaceOrder = () => {

    if (cart.length === 0) {

        alert("Please add items");

        return;

    }

    // Only parcel orders open payment popup
    if (isParcel) {

        setShowPayment(true);

        return;

    }

    // Dine-in orders continue normally
    placeOrder();

};
const confirmParcel = async (payment) => {

    const order = {

        customerName: payment.customerName,

        mobile: payment.mobile,

        discount: Number(payment.discount),

        paymentMethod: payment.paymentMethod,

        orderType: "PARCEL",

        tableNumber: null,

      items: cart.map(item => ({
    menuId: item.id,
    quantity: item.quantity,
    type: item.type
   }))

    };

    try {

        const response = await axios.post(

            "https://hariom-restaurant-backend-3.onrender.com/api/orders",

            order

        );

        const orderId = response.data.id;

        setCart([]);

        setDrawerOpen(false);

        setShowPayment(false);

        window.open(

            "/waiter/bill/" + orderId,

            "_blank"

        );

        navigate("/waiter-dashboard");

    }

    catch (error) {

        console.log(error);

        alert("Unable to place parcel order");

    }

};
    const placeOrder = async () => {

    if (cart.length === 0) {
        alert("Please add at least one item.");
        return;
    }

    const order = {

        customerName: isParcel
            ? "Parcel Customer"
            : `Table ${tableNumber}`,

        tableNumber: isParcel
            ? null
            : Number(tableNumber),

        orderType: isParcel ? "PARCEL" : "DINE_IN",

        items: cart.map(item => ({
    menuId: item.id,
    quantity: item.quantity,
    price: item.price,
    type: item.type
}))
    };

    try {

        if (isParcel) {

            await axios.post(
                "https://hariom-restaurant-backend-3.onrender.com/api/orders",
                order
            );

            alert("Parcel Order Placed Successfully");

        } else if (runningOrder == null) {

            await axios.post(
                "https://hariom-restaurant-backend-3.onrender.com/api/orders",
                order
            );

            alert("Order Placed Successfully");

        } else {

            await axios.post(
                `https://hariom-restaurant-backend-3.onrender.com/api/orders/${runningOrder.id}/items`,
                order
            );

            alert("Items Added Successfully");

        }

        setCart([]);
        setDrawerOpen(false);

        if (!isParcel) {
            checkRunningOrder();
        }

        navigate("/waiter-dashboard");

    } catch (error) {

        console.error(error);

        alert("Unable to place order");

    }

};

    const filteredMenus = menus.filter(menu =>

    selectedCategory === "All" ||
    menu.category?.name === selectedCategory

);
   return (
    <>
        <WaiterNavbar />

        <div className="waiter-container">

            {/* Header */}

            <div className="waiter-header">

                <button
                    className="back-btn"
                    onClick={() => navigate(-1)}
                >
                    ←
                </button>

                <h2>Hari Om Dosa</h2>

            </div>

            <div className="table-title">
                <h3>
    {isParcel
        ? "🛍 Parcel Order"
        : `🍽 Table ${tableNumber}`}
</h3>

<small>
    {cart.length} {cart.length === 1 ? "Item" : "Items"}
</small>
</div>

<div className="size-section">

    <span className="size-title">Size :</span>

    <button
        className={selectedType === "Oil" ? "size-btn active" : "size-btn"}
        onClick={() => setSelectedType("Oil")}
    >
        Oil
    </button>

    <button
        className={selectedType === "Butter" ? "size-btn active" : "size-btn"}
        onClick={() => setSelectedType("Butter")}
    >
        Butter
    </button>

</div>

<div className="pos-layout">

    <div className="category-panel">

        {categories.map(cat => (

            <button
                key={cat}
                className={
                    selectedCategory === cat
                        ? "category active"
                        : "category"
                }
                onClick={() => setSelectedCategory(cat)}
            >
                {cat}
            </button>

        ))}

    </div>

    <div className="product-panel">

        <div className="menu-grid">

            {filteredMenus.map(menu => (

                <div className="menu-card" key={menu.id}>

                    <img
                        src={`https://hariom-restaurant-backend-3.onrender.com/uploads/${menu.image}`}
                        alt={menu.name}
                    />

                    <div className="menu-bottom">

                        <h3>{menu.name}</h3>

                     <h2>
  ₹ {selectedType === "Oil"
      ? menu.oilPrice
      : menu.butterPrice}
</h2>

                        <button
    onClick={() =>
        addToCart({
            ...menu,
            price:
                selectedType === "Oil"
                    ? menu.oilPrice
                    : menu.butterPrice,
            type: selectedType
        })
    }
>
    Add
</button>

                    </div>

                </div>

            ))}

        </div>

    </div>

</div>

        {/* Bottom Cart */}

        {

            cart.length > 0 && (

                <div className="cart-footer">

                    <div>

                        <h3>

                            🍽 Table {tableNumber}

                        </h3>

                        <small>

                            {cart.length} Items

                        </small>

                    </div>

                    <button
                        className="view-cart-btn"
                        onClick={() =>
                            setDrawerOpen(true)
                        }
                    >

                        View Cart • ₹ {total}

                    </button>

                </div>

            )

        }

        <CartDrawer

            open={drawerOpen}

            onClose={() =>
                setDrawerOpen(false)
            }

            cart={cart}

            increaseQty={increaseQty}

            decreaseQty={decreaseQty}

            removeItem={removeItem}

            total={total}

            placeOrder={handlePlaceOrder}

            runningOrder={runningOrder}

        />
        <ParcelPaymentModal
    open={showPayment}
    total={total}
    onClose={() => setShowPayment(false)}
    onConfirm={confirmParcel}
/>
        </div>

    </>

);
}

export default WaiterMenu;