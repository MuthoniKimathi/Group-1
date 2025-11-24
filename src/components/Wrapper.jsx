import React from 'react'
import SignIn from './SignIn'
import SignUp from './SignUp'
import Products from './Products'
import ProductsDetail from './ProductsDetail'
import CheckOut from './CheckOut'
import { Route, Routes } from 'react-router-dom'

function Wrapper() {
  return (
    <div>
        <Routes>
        <Route path="/" element={<SignIn />}></Route>
        <Route path="/signup" element={<SignUp />}></Route>
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductsDetail />} />
        <Route path="/checkout" element={<CheckOut />} />
        </Routes>
    </div>
  )
}

export default Wrapper