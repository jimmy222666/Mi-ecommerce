import React, { useEffect, useState } from "react";
import "./Styles/GlobalStyles.css";
import "./Styles/Section.css";
import { Header } from "./Components/Landing/Header";
import { CategoryFilter } from "./Components/Landing/CategoryFilter";
import { ProductList } from "./Components/Landing/ProductList";

export default function ProyectoApp() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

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

  // 🔹 Filtrado por categorías
  useEffect(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category),
      );
    }

    setFilteredProducts(result);
  }, [products, selectedCategories]);

  return (
    <>
      <Header />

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
