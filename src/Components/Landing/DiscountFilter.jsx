import React from "react";

export const DiscountFilter = ({ onlyDiscount, setOnlyDiscount }) => {
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={onlyDiscount}
        onChange={() => setOnlyDiscount(!onlyDiscount)}
      />
      Solo Descuentos
    </label>
  );
};
