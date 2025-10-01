import React from "react";
import MealItem from "./MealItem";
import useMeals from "../hooks/useMeals";
import type { Meal } from "../types/Meal";

interface MealsListProps {
  onAddToCart: (meal: Meal, amount: number) => void;
}

const MealsList: React.FC<MealsListProps> = ({ onAddToCart }) => {
  const { meals, loading, error, refetch } = useMeals();

  if (loading) {
    return (
      <div className="loading-container">
        <p>Caricamento prodotti...</p>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>Errore nel caricamento</h3>
        <p>{error}</p>
        <button 
          onClick={refetch} 
          className="retry-button"
        >
          Riprova
        </button>
      </div>
    );
  }

  return (
    <section style={{
      maxWidth: "900px",
      margin: "2rem auto",
      background: "grey",
      borderRadius: "10px",
      padding: "2rem"
    }}>
      {meals.map(meal => <MealItem key={meal.id} meal={meal} onAddToCart={onAddToCart} />)}
    </section>
  );
};

export default MealsList;
