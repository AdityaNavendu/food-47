 import React from 'react'
 import { assets } from '../../assets/assets'
 import './FoodItem.css'
  import { useContext } from 'react';
  import { FoodContext } from '../../Components/Context/FoodContext.jsx';
  const FoodItem = ({id,name,price,description,image}) => {
   const { CartItems ,addToCart, removeFromCart } = useContext(FoodContext);
   return (
     <div className='food-item'>
        <div className='food-item-image-container'>
            <img src={image} alt="" className="food-item-image" />
            {!CartItems[id]?
               <img className='add' onClick={()=>addToCart(id) } src={assets.add_icon_white} alt=''/>
            :
               <div className='food-item-counter'>
                <img src={assets.remove_icon_red} alt='' onClick={()=>removeFromCart(id)}/>
                <p>{CartItems[id]}</p>
                <img src={assets.add_icon_green} alt=''  onClick={()=>addToCart(id)}  />
               </div>

            }
        </div>
        <div className='food-item-info'>
            <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt=''/>
            </div>
            <p className='food-item-desc'>{description}</p>
            <p className='food-item-price'>${price}</p>
        </div>
       
     </div>
   )
 }
 
 export default FoodItem
 