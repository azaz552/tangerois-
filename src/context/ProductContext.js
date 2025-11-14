import React, { createContext, useReducer, useEffect } from "react";
import { productReducer, initialState } from "./productReducer";
import { productsData } from "../data/products";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  useEffect(() => {
    dispatch({ type: "INIT_PRODUCTS", payload: productsData });
  }, []);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
