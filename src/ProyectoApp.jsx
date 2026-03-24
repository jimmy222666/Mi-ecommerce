import React, { useEffect, useState } from "react";
import cart from "./assets/Icons/cart2.svg";
import "./Styles/Header.css";
import "./Styles/GlobalStyles.css";
import "./Styles/Section.css";
import { SearchBar } from "./../src/Components/Landing/SearchBar";
import { CategoryFilter } from "./Components/Landing/CategoryFilter";
import { ProductList } from "./Components/Landing/ProductList";
import { Loader } from "./Components/Landing/Loader";
import { DiscountFilter } from "./Components/Landing/DiscountFilter";
import "./Styles/Pages.css";
import { Order } from "./Components/Landing/Order";
const ITEMS_PAGE = 9;

export default function ProyectoApp() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setFilteredProducts(data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("Error al cargar productos");
        setLoading(false);
      });
  }, []);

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
        selectedCategories.includes(product.category),
      );
    }

    if (search.trim() !== "") {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (onlyDiscount) {
      result = result.filter((p) => p.discountPercentage >= 5);
    }

    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOrder === "rating-asc") {
      result.sort((a, b) => a.rating - b.rating);
    } else if (sortOrder === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [products, selectedCategories, search, onlyDiscount, sortOrder]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PAGE,
    currentPage * ITEMS_PAGE,
  );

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
        <div className="category-filter">
          <CategoryFilter
            categories={categories}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
          <Order sortOrder={sortOrder} setSorOrder={setSortOrder} />
          <DiscountFilter
            onlyDiscount={onlyDiscount}
            setOnlyDiscount={setOnlyDiscount}
          />
        </div>

        {loading && <Loader />}
        {error && <p className="error"> {error} </p>}
        {!loading &&
          (paginatedProducts.length > 0 ? (
            <>
              <ProductList products={paginatedProducts} />

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    ← Anterior
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={currentPage === page ? "page-active" : ""}
                      >
                        {page}
                      </button>
                    ),
                  )}

                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(p + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Siguiente →
                  </button>
                </div>
              )}

              <p className="pagination-info">
                Mostrando {paginatedProducts.length} de{" "}
                {filteredProducts.length} productos - Pagina {currentPage} de{" "}
                {totalPages || 1}
              </p>
            </>
          ) : (
            <div className="no-results">
              <p>
                Lo sentimos, no encontramos productos que coincidan con "
                {search}"
              </p>
            </div>
          ))}
      </section>
    </>
  );
}
