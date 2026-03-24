import React from "react";
import cart from "./../../assets/Icons/cart.svg";
import star from "./../../assets/Icons/estrella.png";

export const ProductCard = ({ product }) => {
  const ValidDiscount = product.discountPercentage >= 5;
  const discountedPrice = ValidDiscount
    ? (
        product.price -
        (product.price * product.discountPercentage) / 100
      ).toFixed(2)
    : product.price.toFixed(2);

  return (
    <div className="card-container">
      <div className="product-image-wrapper">
        <img src={product.thumbnail} alt={product.title} />

        {ValidDiscount && (
          <span className="badge-discount">-{product.discountPercentage}%</span>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>

        <div className="price-container">
          {ValidDiscount && (
            <span className="price-original">${product.price}</span>
          )}
          <span className="price-current">${discountedPrice}</span>

          <div className="rating">
            <img src={star} alt="" />
            <p> {product.rating} </p>
          </div>
        </div>
      </div>

      <button className="add-to-cart-btn">
        Añadir al carrito
        <img className="cart-icon" src={cart} alt="" />
      </button>
    </div>
  );
};
