import React, { createContext, useState } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.item_id === item.item_id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.item_id === item.item_id
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      } else {
        return [...prevCart, item];
      }
    });
    console.log("Cart after adding item:", cart); // Add this line
  };

  const removeFromCart = (item_id) => {
    setCart((prevCart) => prevCart.filter((item) => item.item_id !== item_id));
    console.log(`Item with ID ${item_id} removed from cart`);
  };

  const clearCart = () => {
    setCart([]);
    console.log("Cart cleared"); // Debugging log
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const placeOrder = async () => {
    try {
      const orderItems = cart.map((item) => ({
        item_id: item.item_id,
        amount: item.quantity,
        unit_price: item.item_price,
        table_no: item.table_no || 5, // Default hardcoded table_no for testing
      }));

      console.log("Order items:", orderItems); // Debugging log

      // Validate order items to ensure no undefined fields
      const isValid = orderItems.every(
        (item) =>
          item.item_id !== undefined &&
          item.amount !== undefined &&
          item.unit_price !== undefined &&
          item.table_no !== undefined
      );

      if (!isValid) {
        throw new Error("Some order items have undefined fields.");
      }

      await axios.post("http://localhost:5000/api/v1/orders", {
        items: orderItems,
      });
      clearCart();
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        getTotalItems,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
