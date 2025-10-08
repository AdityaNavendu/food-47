import React, { createContext, useEffect, useState } from "react";
import { food_list } from "../../assets/assets";

export const FoodContext = createContext();

export function FoodContextProvider({ children }) {
  const [foodItems, setFoodItems] = useState([]);
  const [CartItems, setCartItems] = useState([]);
  const url = "http://localhost:5000";
  const [token, setToken] = useState("");

  const addToCart = (itemId) => {
    if (!CartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
    let TotalAmount = 0;
    for (const item in CartItems) {
      if (CartItems[item] > 0) {
        let iteminfo = food_list.find((product) => product._id == item);
        TotalAmount += iteminfo.price * CartItems[item];
      }
    }
    return TotalAmount;
  };
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
    }
  }, []);

  return (
    <FoodContext.Provider
      value={{
        foodItems,
        setFoodItems,
        CartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        
        setToken,
        food_list
      }}
    >
      {children}
    </FoodContext.Provider>
  );
}
