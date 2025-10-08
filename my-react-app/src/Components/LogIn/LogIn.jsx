import React, { useEffect } from 'react'
import './LogIn.css'
import { useState } from 'react'
import { assets } from '../../assets/assets';
import { useContext } from 'react';
import { FoodContext } from '../Context/FoodContext';
import axios from 'axios';
const LogIn = ({ SetShowLogin }) => {

const {url,setToken} = useContext(FoodContext);

  const [CurrentState, setCurrentState] = useState("signup");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData(data => ({
      ...data,
      [name]: value
    }))
  }
  const onlogin = async (e) => {
    e.preventDefault();
    let endpoint = CurrentState === "login" ? url +"/api/user/login" : url+ "/api/user/signup";
    const response = await axios.post(url + endpoint, data);
    if(response.data.success){
      setToken(response.data.token);
      localStorage.setItem("token",response.data.token);
      SetShowLogin(false);
    }else{
      alert(response.data.message);
    }
    const result = response.data;
    console.log(result);
  };

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div className="login">
      <form onSubmit={onlogin} className="login-container">
        <div className="login-title">
          <h2>{CurrentState}</h2>
          <img
            src={assets.cross_icon}
            alt=""
            className="cross-icon"
            onClick={() => SetShowLogin(false)}
          />
        </div>
        <div className="login-inputs">
          {CurrentState === "login" ? (
            <></>
          ) : (
            <input name='name' onChange={onChangeHandler} type="text" value={data.name} placeholder="Enter your name" />
          )}
          <input name='email' onChange={onChangeHandler} type="email" value={data.email} placeholder="Enter your email" />
          <input name='password' onChange={onChangeHandler} type="password" value={data.password} placeholder="Enter your password" />
          {CurrentState === "signup" && (
            <input type="password" placeholder="Confirm password" />
          )}
        </div>
        <button type="submit">
          {CurrentState == "Sign Up" ? "create account" : "Log In"}
        </button>
        <div className="login-condition">
          <input type="checkbox" required />
          <p>
            I agree to the <span>Terms & Conditions</span> and{" "}
            <span>Privacy Policy</span>
          </p>
        </div>
        {CurrentState === "login" ? (
          <p>
            create a account ?
            <span onClick={() => setCurrentState("signup")}>click here</span>
          </p>
        ) : (
          <p>
            {" "}
            already have a account?{" "}
            <span onClick={() => setCurrentState("login")}>login now</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LogIn
