import React from 'react'
import './Sidebar.css'
import { assets } from "../../assets/admin_assets/assets";
import { NavLink } from 'react-router-dom';
const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to="/add" className="sidebar-option">
          <img src={assets.add_icon} alt="" className="order-icon" />
          Add item
        </NavLink>
        <NavLink to="/list" className="sidebar-option">
          <img src={assets.order_icon} alt="" className="order-icon" />
          list
        </NavLink>
        <NavLink to="/order" className="sidebar-option">
          <img src={assets.order_icon} alt="" className="order-icon" />
          order
        </NavLink>
      </div>
    </div>
  );
}
export default Sidebar
