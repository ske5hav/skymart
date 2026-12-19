
import React, { useContext } from "react";

import "./Cart.css";
import UserCard from "../componant/usercard.jsx";
import { mystore } from "../contex/Mystore";

const Cart = () => {

  const { cart } = useContext(mystore);

const grandTotal = cart.reduce(
  (total, item) =>
    total + Number(item.price) * (Number(item.quantity) || 1),
  0
);

  return (
    <>
      <div className="cart">
        <h1>My Cart</h1>
        <p>Total Products: {cart.length}</p>
        <h3>Total Price ${grandTotal}</h3>
      

      {cart.length === 0 ? (

        <h2>Your Cart Is Empty!</h2>

      ) : (

        <div className="cartcantainor ">

          {cart.map((item, index) => (
            <UserCard
              key={`${item.id}-${index}`}
              cart={item }
              grandTotal={grandTotal}
            />
          ))}

        </div>

      )}
    </div>
    </>
  );
};

export default Cart;
