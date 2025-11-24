import { useParams } from "react-router-dom";
import products from "../data";
import Header from "./Header";

export default function ProductDetail() {
  const { id } = useParams();
  
  
  const product = products.find(item => item.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-10">Product not found</h2>;
  }

  return (
    <div className="p-30 mb-50">
      <Header></Header>
      <div className="flex mt-10">
      <img 
        src={product.image} 
        alt={product.name} 
        className=" rounded-xl shadow-lg mr-6 w-60 h-60 object-cover"
      />

       <div>
      <h2 className="text-3xl font-bold mt-4">{product.name}</h2>
      <p className="mt-4 text-gray-600">{product.description}</p>
      <p className="text-xl text-gray-700 mt-2">{product.price}ksh</p>

      <button className="mt-6 w-full bg-blue-950 py-3 text-white rounded-lg hover:bg-blue-900">
        Add to Cart
      </button>
      </div>
      </div>
    </div>
  );
}
