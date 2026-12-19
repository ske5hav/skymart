
import React from "react";
import { NavLink, useNavigate } from "react-router";
import "./Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();

  // Logged-in user ka data
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const userName = currentUser?.name || "Guest";

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <nav className="navbar">

      <h2 className="logo">
        SKY<span>MART</span>
      </h2>

      <div className="nav-links">

        <NavLink to="/main" end>HOME</NavLink>

        <NavLink to="/main/product">PRODUCT</NavLink>

        <NavLink to="/main/cart">CART</NavLink>

        <span className="user-name">
          Hi, {userName}
        </span>

        <button className="logout-btn" onClick={handleLogout}>
          LOGOUT ↗
        </button>

      </div>

    </nav>
  );
};

export default Navbar;
