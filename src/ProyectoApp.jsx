import React, { useEffect, useState } from "react";
import cart from "./assets/Icons/cart2.svg";
import "./Styles/Header.css";
import "./Styles/GlobalStyles.css";
import "./Styles/Section.css";
import { SearchBar } from "./../src/Components/Landing/SearchBar";
import { CategoryFilter } from "./Components/Landing/CategoryFilter";
import { ProductList } from "./Components/Landing/ProductList";

export default function ProyectoApp() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const[search, setSearch]= useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setFilteredProducts(data.products);
      })
      .catch(() => {
        console.log("Error al cargar los productos");
      });
  }, []);

  // 🔹 Obtener categorías
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => {
        console.log("Error al cargar las categorías");
      });
  }, []);

 
useEffect(() => {
  let result = [...products];


  if (selectedCategories.length > 0) {
    result = result.filter((product) =>
      selectedCategories.includes(product.category)
    );
  }

  
  if (search.trim() !== "") {
    result = result.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  setFilteredProducts(result);
}, [products, selectedCategories, search]);

  return (
    <>
      <header className="header">
        <h1 className="logo">
          T-<span>SHOP</span>
        </h1>
        <SearchBar search={search} setSearch={setSearch} />
        <div className="cart-container">
          <button className="cart-btn">
            <img src={cart} alt="Carrito" />
            <span className="cart-count">0</span>
          </button>
        </div>
      </header>

      <section className="landing">
        <CategoryFilter
          categories={categories}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
        />

        <ProductList products={filteredProducts} />
      </section>
    </>
  );
}
