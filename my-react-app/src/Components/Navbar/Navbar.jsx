import React, { useState } from "react";
import { assets } from "../../assets/assets";
import "./navbar.css";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { FoodContext } from "../../Components/Context/FoodContext";
const Navbar = ({ SetShowLogin }) => {
  const [menu, setMenu] = useState("HOME");
  const { getTotalCartAmount, token, setToken } = useContext(FoodContext);
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  }
  return (
    <div className="navbar">
      <Link to="/">
        
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("HOME")}
          className={menu === "HOME" ? "active" : ""}
        >
          HOME
        </Link>

        <a
          href="#explore-menu"
          onClick={() => setMenu("MENU")}
          className={menu === "MENU" ? "active" : ""}
        >
          MENU
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("MOBILE APP")}
          className={menu === "MOBILE APP" ? "active" : ""}
        >
          MOBILE APP
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("CONTACT")}
          className={menu === "CONTACT" ? "active" : ""}
        >
          CONTACT
        </a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <Link to="/cart"><img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </div>
           {!token?<button onClick={() => SetShowLogin(true)}>SIGN IN</button>:
           <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="navbar-profile-dropdown">
              <li onClick={()=>navigate("/myorder")}><img src={assets.bag_icon} alt="" /></li>
              <hr />
              <li onClick={logout}><img src={assets.logout_icon} alt="" /></li>
              <hr />
            </ul>
            </div>}
      </div>
    </div>
  );
};

export default Navbar;
