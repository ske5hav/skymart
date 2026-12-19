
import React, { useState, useEffect, useContext } from "react";
import ProductCard from "../componant/productcard.jsx";
import "./Product.css";
import api from "../config/middle.jsx";
import { mystore } from "../contex/Mystore.jsx";

const Product = () => {

  const { products, setProducts } = useContext(mystore);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // API CALL
  const apid = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);

    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);
    }
  };

  // DEBOUNCE SEARCH
  useEffect(() => {

    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 700);

    return () => clearTimeout(timer);

  }, [search]);

  // FILTER PRODUCTS
  const filteredProducts = products.filter((item) => {
    const result = item.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    return result;
  });

  // FETCH DATA
  useEffect(() => {
    apid();
  }, []);

  return (
    <div className="product-page">

      <h1>
        Our <span>Products</span>
      </h1>

      {/* SEARCH INPUT */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {loading ? (

        <h2>Loading Products...</h2>

      ) : filteredProducts.length === 0 ? (

        <h2>No Products Found!</h2>

      ) : (

        <div className="product-container">

          {filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
            />
          ))}

        </div>

      )}

    </div>
  );
};

export default Product;
