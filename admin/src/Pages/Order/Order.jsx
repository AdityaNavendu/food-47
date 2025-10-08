import React from "react";
import "./Order.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../assets/admin_assets/assets";
const Order = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(url + "api/order/list");
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const statushandle = async (orderId, newStatus) => {
    try {
      const response = await axios.post(url + "api/order/update-status", {
        orderId,
        newStatus,
      });
      if (response.data.success) {
        toast.success("Order status updated successfully");
        fetchOrders();
      } else {
        toast.error("Error updating order status");
      }
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  });

  return (
    <div className="order add">
      <h1>Orders</h1>
      <div className="order-list">
        {orders.map((order, index) => (
          <div className="order-item" key={index}>
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className="order-item-food">
                {order.items.map((item, idx) => {
                  if (idx === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + ",";
                  }
                })}
              </p>
              <p className="order-item-name">
                {order.address.firstName + " " + order.address.lastName}
              </p>
              <p className="order-item-address">
                {order.address.address}, {order.address.city},{" "}
                {order.address.state}, {order.address.zipcode}
              </p>
              <p className="order-item-phone">{order.address.phone}</p>
              <p className="order-item-total">Total: ₹{order.totalPrice}</p>
              <p className="order-item-status">Status: {order.status}</p>

              <select
                onChange={(e) => statushandle(order._id, e)}
                value={order.status}
                className="order-item-select"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Order;
