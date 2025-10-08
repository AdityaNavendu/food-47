import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { FoodContextProvider } from './Components/Context/FoodContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <FoodContextProvider>
      <App />
  </FoodContextProvider>
)



