import React, { useEffect, useState, useContext, } from "react";
import "./MyOrder.css";
import axios from "axios";
import { FoodContext } from "../../Components/Context/FoodContext";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
const MyOrder = () => {
  const [data, setData] = useState([]);
  const { url, token, getTotalamount } = useContext(FoodContext);
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        url + "/api/v1/order/get-orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setData(response.data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  });
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }else if(getTotalamount() === 0){
    navigate("/cart");
    }
  },);
  

  return (
    <div className="my-order">
      <h1>My Orders</h1>
      <div className="container">
        {data.map((order, index) => {
          return (
            <div key={index} className="my-order-item">
              <img src={assets.parcel_icon} alt="" />
              <p>
                {order.items.map((items, index) => {
                  if (index === order.items.length - 1) {
                    return items.name + "*" + items.quantity;
                  } else {
                    return items.name + ", ";
                  }
                })}
              </p>
              <p>${order.totalAmount}</p>
              <p>{new Date(order.createdAt).toLocaleDateString()}</p>
              <p
                className={
                  order.status === "pending"
                    ? "status pending"
                    : order.status === "delivered"
                    ? "status delivered"
                    : "status cancelled"
                }
              >
                <span className="dot">&#x25cf;</span>
                 {order.status}
              </p>
              <p>{order.items.length}</p>
                 <button>track order</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrder;
