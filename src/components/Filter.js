import React, { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";

const Filter = () => {
  const { state, dispatch } = useContext(ProductContext);
  const [category, setCategory] = useState(state.selectedCategory);
  const [priceMin, setPriceMin] = useState(state.priceRange[0]);
  const [priceMax, setPriceMax] = useState(state.priceRange[1]);

  const applyFilters = () => {
    dispatch({
      type: "FILTER_PRODUCTS",
      payload: { category, min: priceMin, max: priceMax },
    });
  };

  const resetFilters = () => {
    dispatch({ type: "RESET_FILTERS" });
    setCategory("Tous");
    setPriceMin(state.originalRange[0]);
    setPriceMax(state.originalRange[1]);
  };

  return (
    <div className="p-3 filter-box rounded mb-4">
      <h5>Catégories</h5>
      {state.categories.map(cat => (
        <div key={cat}>
          <input
            type="radio"
            name="category"
            checked={category === cat}
            onChange={() => setCategory(cat)}
          />
          <label className="ms-2">{cat}</label>
        </div>
      ))}

      <h5 className="mt-3">Prix (MAD)</h5>
      <input
        type="number"
        value={priceMin}
        onChange={e => setPriceMin(Number(e.target.value))}
        className="me-2 form-control"
      />
      -
      <input
        type="number"
        value={priceMax}
        onChange={e => setPriceMax(Number(e.target.value))}
        className="ms-2 form-control"
      />
      <div className="mt-3">
        <button className="btn btn-primary btn-sm me-2" onClick={applyFilters}>
          Appliquer
        </button>
        <button className="btn btn-secondary btn-sm" onClick={resetFilters}>
          Réinitialiser
        </button>
      </div>
    </div>
  );
};

export default Filter;
