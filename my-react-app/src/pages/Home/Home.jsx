import React, { useContext, useEffect, useState } from 'react';
import './Home.css'
import Header from '../../Components/Header/Header'
import ExploreMenu from '../../Components/EploreMenu/ExploreMenu'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay.jsx'
import AppDownload from '../../Components/AppDownload/AppDownload.jsx'
import { FoodContext } from '../../Components/Context/FoodContext';

const Home = () => {
  const { foodItems, setFoodItems } = useContext(FoodContext);
  const [category, setCategory] = useState()

  useEffect(() => {
    // Example fetch, replace with your API
    fetch('/api/food/list')
      .then(res => res.json())
      .then(data => setFoodItems(data.data || []));
  }, [setFoodItems]);

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory}  />
      <FoodDisplay  category={category}/>
      <AppDownload />
      <h1>Home</h1>
      {/* Render foodItems */}
      {foodItems.map(item => (
        <div key={item._id}>{item.name}</div>
      ))}
    </div>
  )
}

export default Home
