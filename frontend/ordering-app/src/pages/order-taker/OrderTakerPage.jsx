import React from "react";
import OrderTakerHeader from "../../components/order-taker/header/OrderTakerHeader";
import OrderTakerMain from "../../components/order-taker/main/OrderTakerMain";
import OrderTakerFooter from "../../components/order-taker/footer/OrderTakerFooter";

const OrderTakerPage = () => {
  return (
    <React.Fragment>
      <OrderTakerHeader />
      <OrderTakerMain />
      <OrderTakerFooter />
    </React.Fragment>
  );
};

export default OrderTakerPage;
