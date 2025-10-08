import React, { useContext } from 'react';
import './Cart.css'
import { Link } from "react-router-dom";
import { FoodContext } from '../../Components/Context/FoodContext';
import { useNavigate } from 'react-router-dom';
const Cart = () => {
  const { cart, setCart, food_list, removeFromCart, getTotalCartAmount } =
    useContext(FoodContext);
    const navigate = useNavigate();

  const cartItemsObj = food_list.reduce((acc, item) => {
    acc[item._id] = cart[item._id] || 0;
    return acc;
  }, {});

  const removeFromCartHandler = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>items</p>
          <p>title</p>
          <p>price</p>
          <p>quantity</p>
          <p>total</p>
          <p>removeFromCart</p>
        </div>
        <br />
        <hr />
        {Object.keys(cartItemsObj).map((itemId, index) => {
          const item = food_list.find((item) => item._id === itemId);
          return (
            <div className="cart-items-item cart-items-title" key={index}>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>${item.price}</p>
              <p>{cartItemsObj[itemId]}</p>
              <p>{item.price * cartItemsObj[itemId]}</p>
              <button onClick={() => removeFromCartHandler(item._id)}>Remove</button>
            </div>
          );
        })}
      </div>
      <div className="cart-bottom">
         <div className="cart-total">
          <h3>total</h3>
          <div>
            <div className="cart-total-detail">
              <p>subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <div className="cart-total-detail">
              <p>delivery fee</p>
              <p>${getTotalCartAmount()==0?0:2}</p>
            </div>
            <div className="cart-total-detail">
              <p>total</p>
              <p>${getTotalCartAmount()==0?0:getTotalCartAmount()+2}</p>
            </div>
          </div>
          <button onClick={() => navigate("/placeorder")}>checkout</button>
        </div>
      
      </div>
      <div className="cart-promocode">
        <div>
          <p> if you have a promo code enter it here </p>
          <div className="cart-promocode-input">
            <input type="text" placeholder="enter promo code" />
            <button>apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;