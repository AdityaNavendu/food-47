"use client";
import React from 'react';
import Navbar from './Components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Footer from './Components/Footer/Footer';
import LogIn from './Components/LogIn/LogIn';
import { useState } from 'react';
import Verify from './pages/Verify/Verify';
import MyOrder from './pages/MyOrder/MyOrder';
import { FoodContextProvider } from './Components/Context/FoodContext.jsx';

const App = () => {

 const [ShowLogin, SetShowLogin] = useState(false);

  return (
    <FoodContextProvider>
      {ShowLogin?<LogIn SetShowLogin={SetShowLogin} />:<></>}
      <Router>
        <div>
          <Navbar SetShowLogin={SetShowLogin} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/placeorder" element={<PlaceOrder />} />
            <Route path='/verify' element={<Verify />} />
            <Route path="/myorder" element={<MyOrder />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </FoodContextProvider>
  );
};

export default App;
