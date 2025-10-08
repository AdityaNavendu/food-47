// Example usage in a component
import React, { useContext } from "react";
import { FoodContext } from "../../Components/Context/FoodContext";
import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";
const FoodDisplay = ({category}) => {
  const { food_list } = useContext(FoodContext);
  return (
    <div className="food-display">
      <h2>TOP DISHES</h2>
      <div className="food-display-list">
        {food_list.map((item,index) => {
          if(category === "" || item.category === category){
            return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} category={item.category} />
         }
         return null;
        })}
      </div>
    </div>
  );
};
export default FoodDisplay;
