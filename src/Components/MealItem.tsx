import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Meal } from "../types/Meal";

interface MealItemProps {
  meal: Meal;
  onAddToCart: (meal: Meal, amount: number) => void;
}

const MealItem: React.FC<MealItemProps> = ({ meal, onAddToCart }) => {
  const [amount, setAmount] = useState<number>(1);
  const navigate = useNavigate();

  const handleAdd = () => {
    onAddToCart(meal, amount);
  };

  const handleViewDetails = () => {
    navigate(`/product/${meal.id}`);
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
      <div>
        <h3>{meal.name}</h3>
        <div><i>{meal.description}</i></div>
        <div style={{ color: "#bb531f", fontWeight: "bold" }}>${meal.price.toFixed(2)}</div>
      </div>
      <div>
        <label>
          Amount{" "}
          <input
            type="number"
            min="1"
            max="10"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            style={{ width: "3rem" }}
          />
        </label>
        <button onClick={handleAdd} style={{
          background: "#822c0b",
          color: "white",
          borderRadius: "25px",
          marginLeft: "0.5rem",
          padding: "0.5rem 1.2rem",
          fontWeight: "bold",
          border: "none"
        }}>
          + Add
        </button>
        <button onClick={handleViewDetails} style={{
          background: "#17a2b8",
          color: "white",
          borderRadius: "25px",
          marginLeft: "0.5rem",
          padding: "0.5rem 1.2rem",
          fontWeight: "bold",
          border: "none"
        }}>
          Dettagli
        </button>
      </div>
    </div>
  );
};

export default MealItem;
