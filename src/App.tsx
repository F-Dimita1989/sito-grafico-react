import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HeaderImage from "./Components/HeaderImage";
import AppRouter from "./AppRouter";
import { CartProvider } from "./contexts/CartContext";
import { UserProvider } from "./contexts/UserContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ProductsProvider } from "./contexts/ProductsContext";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <UserProvider>
        <CartProvider>
          <ProductsProvider>
            <Router>
              <Navbar />
              <HeaderImage />
              <AppRouter />
            </Router>
          </ProductsProvider>
        </CartProvider>
      </UserProvider>
    </ThemeProvider>
  );
};

export default App;
