import React, { useState } from "react";
import { Link } from "react-router-dom";
import products from "../data";
import Header from "./Header";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");

  
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-4">
      <Header></Header>
      

      
      <div className="flex justify-center mb-6 mt-16 border-none outline-none">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow-lg p-4 flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-45 h-45 object-cover rounded-lg"
              />
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className=" font-bold">{product.description}ksh</p>
             <div className="flex text-left">
              <Link
                to={`/products/${product.id}`}
                className=" bg-blue-950 text-white  rounded hover:bg-blue-1000 p-2 mx-3 transition"
              >
                place order
              </Link>
               <p className=" p-2 font-bold">{product.price}ksh</p>
               </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
