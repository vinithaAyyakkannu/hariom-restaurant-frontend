import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState([]);

    const addToCart = (menu) => {

    const existingItem = cartItems.find(
        item =>
            item.id === menu.id &&
            item.type === menu.type
    );

    if (existingItem) {

        setCartItems(
            cartItems.map(item =>
                item.id === menu.id &&
                item.type === menu.type
                    ? {
                          ...item,
                          quantity: item.quantity + 1
                      }
                    : item
            )
        );

    } else {

        setCartItems([
            ...cartItems,
            {
                ...menu,
                quantity: 1,
                type: menu.type
            }
        ]);

    }

};

    // Increase quantity
    const increaseQuantity = (id) => {

        setCartItems(

            cartItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )

        );

    };

    // Decrease quantity
    const decreaseQuantity = (id) => {

        setCartItems(

            cartItems
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)

        );

    };

    // Remove item
    const removeItem = (id) => {

        setCartItems(

            cartItems.filter(item => item.id !== id)

        );

    };

    // Clear cart
    const clearCart = () => {

        setCartItems([]);

    };

    // Total amount
    const totalAmount = cartItems.reduce(

        (total, item) => total + item.price * item.quantity,

        0

    );

    return (

        <CartContext.Provider

            value={{

                cartItems,

                addToCart,

                increaseQuantity,

                decreaseQuantity,

                removeItem,

                clearCart,

                totalAmount

            }}

        >

            {children}

        </CartContext.Provider>

    );

};

export const useCart = () => useContext(CartContext);