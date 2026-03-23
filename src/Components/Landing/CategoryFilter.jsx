import "./../../Styles/FilterCategory.css";
import React from "react";

export const CategoryFilter = ({
  categories,
  selectedCategories,
  setSelectedCategories,
}) => {
  const handleChange = (e) => {
    const value = e.target.value;
    setSelectedCategories(value === "all" ? [] : [value]);
  };

  return (
    <div className="category-filter">
      <h3>Categorías</h3>
      <select
        value={selectedCategories[0] || "all"}
        onChange={handleChange}
        className="category-select"
      >
        <option value="all">Todas las categorias</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};
