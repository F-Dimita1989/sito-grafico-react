import React from "react";
import MealsSummary from "../Components/MealSummary";
import MealsList from "../Components/MealsList";
import { useCart } from "../contexts/CartContext";

const Home: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <main style={{ maxWidth: "900px", marginLeft: "auto", marginRight: "auto", padding: "2rem" }}>
      <MealsSummary />
      <MealsList onAddToCart={addToCart} />
    </main>
  );
};

export default Home;
