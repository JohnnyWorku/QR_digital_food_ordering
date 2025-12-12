import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../../cart/main/cartContext";

const OrderTakerMain = () => {
  const { cart } = useContext(CartContext);
  const [latestOrder, setLatestOrder] = useState(null);

  useEffect(() => {
    if (cart.length > 0) {
      const latest = cart[cart.length - 1]; // Assuming the last item in the array is the latest order
      setLatestOrder(latest);
      console.log("Latest Order:", latest); // Debugging log
    }
  }, [cart]);

  if (!latestOrder) {
    return (
      <div className="container" style={{ marginTop: "100px" }}>
        <h2>Orders</h2>
        <p>No orders to display.</p>
      </div>
    );
  }

  const { table_no, items } = latestOrder;

  return (
    <div className="container" style={{ marginTop: "100px" }}>
      <h2>Orders</h2>
      <div key={table_no} className="mb-4">
        <h3>Table No: {table_no}</h3>
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th scope="col">Item ID</th>
              <th scope="col">Item Name</th>
              <th scope="col">Quantity</th>
              <th scope="col">Unit Price</th>
              <th scope="col">Total Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.item_id}>
                <td>{item.item_id}</td>
                <td>{item.item_name}</td>
                <td>{item.quantity}</td>
                <td>{item.item_price}</td>
                <td>{(item.item_price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTakerMain;
