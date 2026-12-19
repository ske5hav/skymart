
import { createContext, useState , useEffect } from "react";

export const mystore = createContext();

function Mystore({ children }) {

  const [data, setData] = useState(
    JSON.parse(localStorage.getItem("data")) || []);
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) 
  );

     const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // Step 2: Cart change hone par LocalStorage update karna
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const [products, setProducts] = useState([]);

   useEffect(() => {
  console.log("Cart Updated:", cart);
}, [cart]);

  return (
     <mystore.Provider value={{

      data,
      setData,
   
      currentUser,
      setCurrentUser,

      products,
      setProducts,

      cart,
      setCart


    }}>
      {children}
    </mystore.Provider>
  );
}

export default Mystore;
