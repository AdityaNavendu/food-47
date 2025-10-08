import React, { useContext, useEffect, useState } from "react";
import "./placeorder.css";
import axios from "axios";
import { FoodContext } from "../../Components/Context/FoodContext";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(FoodContext);

  const [data, setData] = useState({
    firstName: "", lastName: "", email: "", address: "", phoneNumber: "", city: "", pincode: "", state: "", countryCode: "", country: ""
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData(data => ({
      ...data,
      [name]: value
    }));
  };

  const onPlaceOrder = async (e) => {
    e.preventDefault();
    let orderItems = [];
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let iteminfo = food_list.find((product) => product._id == item);
        orderItems.push({
          productId: iteminfo._id,
          quantity: cartItems[item]
        });
      }
    }
    const orderData = {
      address:data,
      orderItems: orderItems,
      totalAmount: getTotalCartAmount() + 2
    };
      let res = await axios.post(`${url}/api/orders`, orderData, {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });
      if(res.data.success){
        const {session_url}= res.data;
        window.location.replace(session_url);
      }else{
        alert("Order failed");
      }
  };
  const navigate = useNavigate();

  useEffect (() => {
    if(!token){
      navigate("/login");
    }else if(getTotalCartAmount==0){
      navigate("/cart");
    }
  }, );

  return (
    <form onSubmit={onPlaceOrder} className="placeorder">
      <div className="placeorder-left">
        <h2 className="title">Place Order</h2>
        <div className="multi-field active">
          <input required name="firstName" onChange={onChangeHandler} value={data.firstName} type="text" placeholder="Enter first name"/>
          <input required name="lastName" onChange={onChangeHandler} value={data.lastName} type="text" placeholder="Enter last name" />
        </div>

        <input required name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder="Enter email" />
        <input required name="address" onChange={onChangeHandler} value={data.address} type="text" placeholder="Enter address" />
        <div className="multi-field active">
          <input required name="phoneNumber" onChange={onChangeHandler} value={data.phoneNumber} type="number" placeholder="Enter phone number" />
          <input required name="city" onChange={onChangeHandler} value={data.city} type="text" placeholder="Enter city" />
        </div>
        <div className="multi-field active">
          <input required name="pincode" onChange={onChangeHandler} value={data.pincode} type="number" placeholder="Enter pincode" />
          <input required name="state" onChange={onChangeHandler} value={data.state} type="text" placeholder="Enter state" />
        </div>
        <div className="multi-field active">
          <input required name="countryCode" onChange={onChangeHandler} value={data.countryCode} type="number" placeholder="Enter country code" />
          <input required name="country" onChange={onChangeHandler} value={data.country} type="text" placeholder="Enter country" />
        </div>

        <button type="submit">Place Order</button>
      </div>
      <div className="placeorder-right">
        <div className="cart-total">
          <h3>TOTAL</h3>
          <div>
            <div className="cart-total-detail">
              <p>subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <div className="cart-total-detail">
              <p>delivery fee</p>
              <p>${2}</p>
            </div>
            <div className="cart-total-detail">
              <p>total</p>
              <p>${getTotalCartAmount() + 2}</p>
            </div>
          </div>
          <button>proceed to payment</button>
        </div>
      </div>
    </form>
  );
};
export default PlaceOrder;
