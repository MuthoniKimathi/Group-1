import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        
            <ul className='flex justify-between p-4  items-center'>
                <li className='text-1xl text-blue-300'>NzulaShop</li>
                <li className='text-blue-500'><Link to="/products">Home</Link></li>
                <li className='text-gray-600'>cart <button></button></li>
                <li><button className='bg-gray-300 hover:bg-gray-500'>logout</button></li>
            </ul>
        
    </div>
  )
}

export default Header