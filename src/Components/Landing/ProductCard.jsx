import React from "react";

export const ProductCard = ({ product }) => {
  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);
  return (
    <div className="cards">
      <div className="background">
        <img src={product.thumbnail} alt="" />
      </div>
      <h3>{product.title}</h3>
      <div className="price">
        <p className="original">${product.price}</p>
        <p className="discount">${discountedPrice}</p>
         <span className="percent">-{product.discountPercentage}%</span>
      </div>
     
    </div>
  );
};
