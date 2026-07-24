import { useEffect, useState } from "react";
import axios from "axios";
import {
    FaSearch,
    FaStar,
    FaLeaf
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

import "./MenuSection.css";

function MenuSection() {

    const [menus, setMenus] = useState([]);

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const [loading, setLoading] = useState(true);

    const [selectedType, setSelectedType] = useState("Oil");

    const {

        cartItems,

        addToCart,

        increaseQuantity,

        decreaseQuantity

    } = useCart();


    useEffect(() => {

        axios
            .get("https://hariom-restaurant-backend-3.onrender.com/api/menu")
            .then((res) => {

                setMenus(res.data);

                setLoading(false);

            })
            .catch((err) => {

                console.log(err);

                setLoading(false);

            });

    }, []);


    const categories = [
    "All",
    ...new Set(
        menus.map(
            menu => menu.category?.name
            .filter(Boolean)
        )
    )
];


    const filteredMenus = menus.filter((menu) => {

        const searchMatch = (menu.name || "")
            .toLowerCase()
            .includes(search.toLowerCase());

        const categoryMatch =
    category === "All" ||
    menu.category?.name === category;

        return searchMatch && categoryMatch;

    });


    return (

        <section className="menu-section" id="menu">

            <div className="section-title">

                <h5>OUR SPECIAL MENU</h5>

                <h2>Popular Dishes</h2>

                <p>

                    Freshly prepared South Indian dishes made
                    with authentic ingredients.

                </p>

            </div>


            {/* Search */}

            <div className="menu-toolbar">

                <div className="search-box">

                    <FaSearch />

                    <input

                        type="text"

                        placeholder="Search your favourite food..."

                        value={search}

                        onChange={(e) =>
                            setSearch(e.target.value)
                        }

                    />

                </div>

            </div>


            {/* Category Buttons */}

            <div className="category-list">

                {categories.map((cat) => (

                    <button

                        key={cat}

                        className={
                            category === cat
                                ? "active-category"
                                : ""
                        }

                        onClick={() => setCategory(cat)}

                    >

                        {cat}

                    </button>

                ))}

            </div>


            {/* Oil Butter Switch */}

            <div className="price-switch">

                <button

                    className={
                        selectedType === "Oil"
                            ? "active-price"
                            : ""
                    }

                    onClick={() => setSelectedType("Oil")}

                >

                    Oil

                </button>

                <button

                    className={
                        selectedType === "Butter"
                            ? "active-price"
                            : ""
                    }

                    onClick={() => setSelectedType("Butter")}

                >

                    Butter

                </button>

            </div>


            {/* Menu Grid */}

            <div className="menu-grid">

                {loading ? (

                    <h2>Loading Menu...</h2>

                ) : (

                   filteredMenus.map((menu) => {

    const cartItem = cartItems.find(
        item => item.id === menu.id
    );

    const price =
        selectedType === "Oil"
            ? menu.oilPrice
            : menu.butterPrice;

    return (

        <div
            className="menu-card"
            key={menu.id}
        >

            <div className="menu-image">

                <img
                    src={
                        menu.image
                            ? `https://hariom-restaurant-backend-3.onrender.com/uploads/${menu.image}`
                            : "/food-placeholder.jpg"
                    }
                    alt={menu.name}
                    onError={(e) => {
                        e.target.src = "/food-placeholder.jpg";
                    }}
                />

            </div>

            <div className="menu-info">

                <div className="veg-rating">

                    <span className="veg">
                        <FaLeaf />
                        Veg
                    </span>

                    <span className="rating">
                        <FaStar />
                        4.9
                    </span>

                </div>

                <h3>{menu.name}</h3>

                <p>
                    {menu.description ||
                        "Fresh South Indian speciality prepared with premium ingredients."}
                </p>

                <div className="price-row">

                    <h2>₹ {price}</h2>

                    {cartItem ? (

                        <div className="quantity-box">

                            <button
                                onClick={() => decreaseQuantity(menu.id)}
                            >
                                -
                            </button>

                            <span>{cartItem.quantity}</span>

                            <button
                                onClick={() => increaseQuantity(menu.id)}
                            >
                                +
                            </button>

                        </div>

                    ) : (

                        <button
                            className="add-btn"
                            onClick={() =>
                                addToCart({
                                    ...menu,
                                    price,
                                    selectedType
                                })
                            }
                        >
                            + Add
                        </button>

                    )}

                </div>

            </div>

        </div>

    );

})
                )}

            </div>

        </section>

    );

}

export default MenuSection;