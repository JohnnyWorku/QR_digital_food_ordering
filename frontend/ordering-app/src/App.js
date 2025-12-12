import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/home/HomePage";
import MenuPage from "./pages/menu/MenuPage";
import AdminLoginPage from "./pages/admin_login/AdminLoginPage";
import AdminPage from "./pages/admin/AdminPage";
import CartPage from "./pages/cart/CartPage";
import OrderTakerPage from "./pages/order-taker/OrderTakerPage";
import { CartProvider } from "./components/cart/main/cartContext";

function App() {
  return (
    <CartProvider>
      <React.Fragment>
        <Routes>
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<AdminLoginPage />} />
          <Route path="/admins" element={<AdminPage />} />
          <Route path="/order-taker" element={<OrderTakerPage />} />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </React.Fragment>
    </CartProvider>
  );
}

export default App;
