import React, { useState, useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { CartContext } from "../../cart/main/cartContext";

const Counter = ({ item }) => {
  const [quantity, setQuantity] = useState(0);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    if (quantity > 0) {
      const orderItem = { ...item, quantity };
      console.log("Adding item to cart:", orderItem);
      addToCart(orderItem);
    }
  };

  return (
    <div className="d-flex align-items-center">
      <button
        className="btn btn-outline-primary rounded-left"
        onClick={() => {
          if (quantity > 0) setQuantity(quantity - 1);
        }}
      >
        -
      </button>
      <div
        className="bg-white text-black px-3 py-2 border border-dark text-center mx-2"
        data-item="fresh-lemonade"
      >
        {quantity}
      </div>
      <button
        className="btn btn-outline-primary rounded-right"
        onClick={() => setQuantity(quantity + 1)}
      >
        +
      </button>
      <button
        className="btn btn-outline-success ml-2"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Counter;
