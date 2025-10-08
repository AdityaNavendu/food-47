import React, { useContext, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { FoodContext } from '../../Components/Context/FoodContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Verify = () => {
 const [searchParams] = useSearchParams();
 const [message, setMessage] = useState('');

 const success = searchParams.get("success");
 const orderId = searchParams.get("orderId");
 const {url} = useContext(FoodContext)
 const navigate = useNavigate();
    const verifypayment = async()=>{
     try {
       const res = await axios.post(`${url}/api/orders/verifypayment`,{success,orderId});
         console.log(res);
         if(res.data.success){
           navigate(`/order/${orderId}`);
         }else{
           navigate('/');
         }
     } catch (error) {
       console.log(error);
     }
    }

         useEffect(() => {
           const orderId = searchParams.get('orderId');
           const success = searchParams.get('success');
           const token = localStorage.getItem('token');
   
           if (success && orderId) {
             fetch(`/api/myorder/verify?orderId=${orderId}`, {
               method: 'POST',
               headers: { token }
             })
               .then(res => res.json())
               .then(data => setMessage(data.message));
           } else {
             setMessage('Order not verified or cancelled.');
           }
         }, [searchParams]);
         if(!orderId){
          navigate('/')
         }

  return (
    <div className='verify'>
        <div className="spinner">

        </div>
        <h1>Verify Order</h1>
        <p>{message}</p>
      
    </div>
  )
}

export default Verify
