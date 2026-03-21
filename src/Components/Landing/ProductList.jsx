import React from "react";
import "./../../Styles/ProductCard.css";
import { ProductCard } from "./ProductCard";

export const ProductList = ({ products }) => {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
