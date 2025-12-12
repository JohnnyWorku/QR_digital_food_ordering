import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./../../../img/header-images/logo.png";
// import cart from "./../../../img/header-images/cart.png";
import "bootstrap/dist/css/bootstrap.min.css";

const MenuHeader = () => {
  const [activeLink, setActiveLink] = useState(null);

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
            className="nav-link nav-item me-4"
            to="/admins"
            style={navItemStyle("link3")}
            onClick={() => handleClick("link3")}
            onMouseEnter={(e) =>
              (e.target.style.textDecoration = navItemHoverStyle.textDecoration)
            }
            onMouseLeave={(e) =>
              (e.target.style.textDecoration =
                activeLink === "link3" ? "underline" : "none")
            }
          >
            Admins
          </Link>
          <Link
            className="nav-link nav-item me-4"
            to="/order-taker"
            style={navItemStyle("link3")}
            onClick={() => handleClick("link3")}
            onMouseEnter={(e) =>
              (e.target.style.textDecoration = navItemHoverStyle.textDecoration)
            }
            onMouseLeave={(e) =>
              (e.target.style.textDecoration =
                activeLink === "link3" ? "underline" : "none")
            }
          >
            Orders
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default MenuHeader;
