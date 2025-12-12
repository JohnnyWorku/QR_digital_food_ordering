import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import logo from "./../../../img/header-images/logo.png";
import cart from "./../../../img/header-images/cart.png";
import "bootstrap/dist/css/bootstrap.min.css";
import { CartContext } from "../../cart/main/cartContext";

const MenuHeader = () => {
  const [activeLink, setActiveLink] = useState(null);
  const { getTotalItems } = useContext(CartContext);

  const handleClick = (link) => {
    setActiveLink(link);
  };

  const navItemStyle = (link) => ({
    color: "#FFFFFF",
    textDecoration: activeLink === link ? "underline" : "none",
  });

  const navItemHoverStyle = {
    textDecoration: "underline",
  };

  console.log("Total items in cart:", getTotalItems());

  return (
    <nav className="navbar fixed-top" style={{ backgroundColor: "#002359" }}>
      <div className="container-fluid">
        <img src={logo} className="navbar-brand" />
        <div className="d-flex flex-row ms-auto me-4">
          <Link
            className="nav-link nav-item me-4"
            to="/"
            style={navItemStyle("link1")}
            onClick={() => handleClick("link1")}
            onMouseEnter={(e) =>
              (e.target.style.textDecoration = navItemHoverStyle.textDecoration)
            }
            onMouseLeave={(e) =>
              (e.target.style.textDecoration =
                activeLink === "link1" ? "underline" : "none")
            }
          >
            Home
          </Link>
          <Link
            className="nav-link nav-item me-4"
            to="/menu"
            style={navItemStyle("link2")}
            onClick={() => handleClick("link2")}
            onMouseEnter={(e) =>
              (e.target.style.textDecoration = navItemHoverStyle.textDecoration)
            }
            onMouseLeave={(e) =>
              (e.target.style.textDecoration =
                activeLink === "link2" ? "underline" : "none")
            }
          >
            Menu
          </Link>
          <Link
            className="nav-link nav-item"
            to="/cart"
            onClick={() => handleClick("link3")}
          >
            {" "}
            <img
              src={cart}
              alt="Cart"
              style={{
                width: "30px",
                backgroundColor: "white",
                borderRadius: "10%",
                padding: "5px",
              }}
            />{" "}
          </Link>{" "}
          <span
            className="badge badge-pill badge-secondary"
            style={{ display: "inline-block", marginRight: "15px" }}
          >
            {getTotalItems()}
          </span>
          <Link
            className="nav-link nav-item me-4"
            to="/login"
            style={navItemStyle("link2")}
            onClick={() => handleClick("link2")}
            onMouseEnter={(e) =>
              (e.target.style.textDecoration = navItemHoverStyle.textDecoration)
            }
            onMouseLeave={(e) =>
              (e.target.style.textDecoration =
                activeLink === "link2" ? "underline" : "none")
            }
          >
            Log In(As Admin)
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default MenuHeader;
