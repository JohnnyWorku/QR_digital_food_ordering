import React, { useContext } from "react";
import CartHeader from "../../components/cart/header/CartHeader";
import CartMain from "../../components/cart/main/CartMain";
import CartFooter from "../../components/cart/footer/CartFooter";
import { CartContext } from "../../components/cart/main/cartContext";

const CartPage = () => {
  const { cart } = useContext(CartContext);

  return (
    <React.Fragment>
      <CartHeader />
      <CartMain cart={cart} />
      <CartFooter />
    </React.Fragment>
  );
};

export default CartPage;
