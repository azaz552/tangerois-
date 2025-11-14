import React from "react";
import { ProductProvider } from "./context/ProductContext";
import CustomNavbar from "./components/Navbar";
import Home from "./components/Home";

const App = () => {
  return (
    <ProductProvider>
      <CustomNavbar />
      <Home />
      <footer className="footer">© 2025 Tangerois React — Tous droits réservés</footer>
    </ProductProvider>
  );
};

export default App;
