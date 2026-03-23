import React from "react";

export const Order = ({ sortOrder, setSorOrder }) => {
  return (
    <select value={sortOrder} onChange={(e) => setSorOrder(e.target.value)}>
      <option value="none">Sin Ordenar</option>
      <option value="asc">Precio: menor a mayor</option>
      <option value="desc">Precio: mayor a menor</option>
    </select>
  );
};
