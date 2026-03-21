import "./../../Styles/FilterCategory.css"
import React from "react";

export const CategoryFilter = ({
  categories,
  selectedCategories,
  setSelectedCategories,
}) => {
  const handleCheckboxChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  return (
    <div className="category-filter">
      <h3>Categorías</h3>

      {categories.map((category) => (
        <label key={category.slug}>
          <input
            type="checkbox"
            checked={selectedCategories.includes(category.slug)}
            onChange={() => handleCheckboxChange(category.slug)}
          />
          {category.name}
        </label>
      ))}
    </div>
  );
};
