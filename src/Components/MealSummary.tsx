import React from "react";

const MealsSummary: React.FC = () => {
  return (
    <section style={{
      margin: "auto",
      position: "relative",
      top: "-4rem",
      width: "60%",
      background: "#373737ea",
      color: "white",
      padding: "2rem",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.25)"
    }}>
      <h2>Delicious Food, Delivered To You</h2>
      <p>Choose your favorite meal from our broad selection of available meals and enjoy a delicious lunch or dinner at home.</p>
      <p>All our meals are cooked with high-quality ingredients, just-in-time and of course by experienced chefs!</p>
    </section>
  );
};

export default MealsSummary;
