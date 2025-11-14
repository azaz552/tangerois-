import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "./ProductCard";

import Filter from "./Filter";

const Home = () => {
  const { state } = useContext(ProductContext);

  return (
    <div className="container mt-4">
        {/* Hero Section */}
      <div className="hero text-center mb-4">
        <h1 className="fw-bold text-danger mb-3">Bienvenue chez Tangerois</h1>
        <p className="text-muted">Les meilleurs appareils électroménagers aux meilleurs prix.</p>
      <button className="btn ">Découvrir nos produits</button>
      </div>
      <div className="row">
        <div className="col-md-3">
          <Filter />
        </div>
        <div className="col-md-9">
          <div className="row">
            {state.filteredProducts.length > 0 ? (
              state.filteredProducts.map(product => (
                <div key={product.id} className="col-md-4 mb-3">
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <p>Aucun produit ne correspond à vos filtres.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
