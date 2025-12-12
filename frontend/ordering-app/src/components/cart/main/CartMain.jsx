import React, { useContext } from "react";
import { CartContext } from "./cartContext";

const CartMain = ({ cart }) => {
  const { removeFromCart, placeOrder } = useContext(CartContext);

  return (
    <React.Fragment>
      <h2 style={{ marginTop: "120px", marginLeft: "5%" }}>Your Cart</h2>
      <div className="d-flex justify-content-center">
        <table className="table" style={{ width: "80%", marginTop: "50px" }}>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Quantity</th>
              <th scope="col">Price</th>
              <th scope="col">Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.item_id}>
                <td>{item.item_name}</td>
                <td>{item.quantity}</td>
                <td>{item.item_price}</td>
                <td>{item.item_price * item.quantity}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(item.item_id)}
                  >
                    x
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        className="btn btn-warning"
        style={{ marginLeft: "10%", marginTop: "10px" }}
        onClick={placeOrder}
      >
        Place Order
      </button>
    </React.Fragment>
  );
};

export default CartMain;
