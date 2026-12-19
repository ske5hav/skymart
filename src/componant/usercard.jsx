
import React, { useContext } from "react";
import "./UserCard.css";
import { mystore } from "../contex/Mystore";

const UserCard = ({ cart }) => {
  const { setCart } = useContext(mystore);

  // Increase Quantity
  const increase = () => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === cart.id
          ? {
              ...item,
              quantity: (Number(item.quantity) || 1) + 1,
            }
          : item
      )
    );
  };

  // Decrease Quantity
  const decrease = () => {
    if ((Number(cart.quantity) || 1) <= 1) return;

    setCart((prev) =>
      prev.map((item) =>
        item.id === cart.id
          ? {
              ...item,
              quantity: (Number(item.quantity) || 1) - 1,
            }
          : item
      )
    );
  };

  // Remove Product
  const removeItem = () => {
    setCart((prev) =>
      prev.filter((item) => item.id !== cart.id)
    );
  };

  // Safe Values
  const quantity = Number(cart.quantity) || 1;
  const price = Number(cart.price) || 0;
  const total = price * quantity;

  return (
    <div className="user-card">

      <div className="user-avatar">
        <img src={cart.image} alt={cart.title} />
      </div>

      <div className="user-details">

        <h3>{cart.title}</h3>

        <p>Category: {cart.category}</p>

        <p>Price: ${price.toFixed(2)}</p>

        <p>Quantity: {quantity}</p>

        <div className="quantity-control">

          <button onClick={decrease} disabled={quantity <= 1}>
            −
          </button>

          <span>{quantity}</span>

          <button onClick={increase}>
            +
          </button>

        </div>

        <h3>
          Total: ${total.toFixed(2)}
        </h3>

        <button onClick={removeItem} className="remove-btn">
          Remove
        </button>

      </div>

    </div>
  );
};

export default UserCard;
