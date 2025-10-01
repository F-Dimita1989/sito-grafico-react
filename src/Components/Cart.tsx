import React from "react";
import type { Meal } from "../types/Meal";

interface CartItem extends Meal {
  amount: number;
}

interface CartProps {
  onClose: () => void;
  cartItems: CartItem[];
  onRemove: (id: string) => void;
  onDecrement: (id: string) => void;
  onAdd: (meal: Meal, amount: number) => void;
}

const Cart: React.FC<CartProps> = ({ onClose, cartItems, onRemove, onDecrement, onAdd }) => {
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.amount, 0);

  return (
    <div style={{
      position: "fixed",
      top: "20vh",
      left: "calc(50% - 20rem)",
      width: "40rem",
      background: "white",
      color: "black",
      padding: "2rem",
      borderRadius: "15px",
      zIndex: 100,
      boxShadow: "0 2px 8px rgba(0,0,0,0.26)"
    }}>
      <h2 style={{ color: "black", marginTop: 0 }}>Your Cart</h2>
      {cartItems.length === 0 && <p style={{ color: "black" }}>Il carrello è vuoto.</p>}
      {cartItems.map(item => (
        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <div>
            <strong style={{ color: "black" }}>{item.name}</strong> x {item.amount} 
            <div style={{ fontSize: "0.9rem", color: "#bb531f" }}>${(item.price * item.amount).toFixed(2)}</div>
          </div>
          <div>
            <button onClick={() => onDecrement(item.id)} style={{
              border: "1px solid #822c0b",
              borderRadius: "15px",
              marginRight: "0.3rem",
              padding: "0.2rem 0.6rem",
              background: "white",
              color: "#822c0b",
              fontWeight: "bold"
            }}>-</button>
            <button onClick={() => onAdd(item, 1)} style={{
              border: "1px solid #822c0b",
              borderRadius: "15px",
              marginRight: "0.3rem",
              padding: "0.2rem 0.6rem",
              background: "white",
              color: "#822c0b",
              fontWeight: "bold"
            }}>+</button>
            <button onClick={() => onRemove(item.id)} style={{
              border: "none",
              background: "transparent",
              color: "red",
              fontWeight: "bold",
              cursor: "pointer"
            }}>Remove</button>
          </div>
        </div>
      ))}
      <hr style={{ margin: "2rem 0" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "bold", fontSize: "1.2rem", color: "black" }}>Total Amount</span>
        <span style={{ color: "#bb531f", fontWeight: "bold", fontSize: "1.3rem" }}>${totalAmount.toFixed(2)}</span>
      </div>
      <button onClick={onClose} style={{
        border: "1px solid #822c0b",
        background: "white",
        color: "#822c0b",
        borderRadius: "25px",
        margin: "1rem",
        padding: "0.5rem 2rem"
      }}>
        Close
      </button>
      <button style={{
        background: "#822c0b",
        color: "white",
        borderRadius: "25px",
        margin: "1rem",
        padding: "0.5rem 2rem",
        border: "none"
      }}>
        Order
      </button>
    </div>
  );
};

export default Cart;
