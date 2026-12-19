
import React, { useContext , useEffect } from "react";
import "./ProductCard.css";
import { mystore } from "../contex/Mystore";

const ProductCard = ({ item }) => {
  const {cart , setCart }=useContext(mystore)
   
  const cartitem =(()=>{
     setCart((prev) => [...prev , item])
     console.log("Product ID:", item.id);
  })
  

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="product-details">

        <p className="category">
          {item.category}
        </p>

        <h3>{item.title}</h3>

        <div className="rating">
          ⭐ {item.rating.rate}
          <span> ({item.rating.count} Reviews)</span>
        </div>

        <div className="product-bottom">

          <h2>${item.price}</h2>

          <button onClick={()=> cartitem()} className="cart-btn">
            Add to Cart +
          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;
