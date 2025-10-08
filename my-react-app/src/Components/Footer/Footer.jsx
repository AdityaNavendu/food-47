import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="logo" />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="facebook" />
            <img src={assets.linkedin_icon} alt="linkedin" />
            <img src={assets.twitter_icon} alt="twitter" />
          </div>
        </div>
        <div className="footer-content-center">
            <h3>Company</h3>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Services</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h3>Contact Us</h3>
            <ul>
                <li>+91 9876543210</li>
                <li>info@example.com</li>
                <li>123, Main Street, Anytown, USA</li>
            </ul>
        </div>
      </div>
      <hr />
      <h3>Copyright &copy; 2025 Food Delivery. All rights reserved.</h3>
    </div>
  );
};

export default Footer;
