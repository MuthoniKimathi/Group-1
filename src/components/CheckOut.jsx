import React from 'react'
import Header from './Header'
import products from "../data";
import { useParams } from 'react-router-dom';

function CheckOut() {
   const { id } = useParams();
   const product = products.find(item => item.id === Number(id));
  
  return (
    <div>
      <Header></Header>
      <div>
        <h2>Cart</h2>
        <div>
          <div>
            <p>product</p>
            {/* <p>{product.image}</p> */}

          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckOut