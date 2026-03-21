import React from "react";
import cart from "/Ecommerce/Proyecto/src/assets/Icons/cart2.svg";
import "./../../Styles/Header.css";
import { SearchBar } from "./SearchBar";

export const Header = () => {
  return (
    <header className="header">
      {/* Logo */}
      <h1 className="logo">
        T-<span>SHOP</span>
      </h1>
      <SearchBar />

      

      {/* Carrito */}
      <div className="cart-container">
        <button className="cart-btn">
          <img src={cart} alt="Carrito" />
          <span className="cart-count">0</span>
        </button>
      </div>
    </header>
  );
};