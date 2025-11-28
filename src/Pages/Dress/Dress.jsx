

import React from "react";
import { FaStar } from "react-icons/fa";

const Dress = () => {
 
 const products = [
   {
     name: "Handloom khadi cotton hand dyed batik pattern salwar kameez dupatta set beige yellow",
     price: "₹6,499",
     img: "https://www.banarasee.in/cdn/shop/products/DSC_0885_47db8e91-9380-4ced-8d2a-c31c7980ec82_720x.jpg?v=1641557097",
   },
   {
     name: "Banarasee salwar kameez cotton silk resham buti woven fabric peach",
     price: "₹7,499",
     img: "https://www.banarasee.in/cdn/shop/files/IMG_0947_e2b783f3-264e-499c-8576-9c57bbc2ede5_720x.jpg?v=1690285987",
   },
   {
     name: "Banarasee semi katan silk salwar kameez fabric with dupatta zari work grey",
     price: "₹5,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_0268_720x.jpg?v=1712657574",
   },
   {
     name: "Banarasee chanderi cotton stripes salwar kameez fabric with dupatta yellow",
     price: "₹8,499",
    img: "https://www.banarasee.in/cdn/shop/products/DSC_0340_4b558c0e-9865-4784-ad9d-9fc855c5b24f_600x.jpg?v=1631277555",
   },
   {
     name: "banarasee chanderi cotton stripes salwar kameez fabric with dupatta pink",
     price: "₹7,999",
     img: "https://www.banarasee.in/cdn/shop/products/DSC_0326_0fc4d027-b663-46e2-96c2-190c2eaa8227_600x.jpg?v=1631277113",
   },
 ];
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product.name);
  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-gray-200">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 sm:mb-4">
        Best Selling Dress Material
      </h1>
      <p className="text-center text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
        Style Yourself with trendiest of the lot
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="group relative cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-2xl
             transition-shadow duration-300"
          >
            {/* Image */}
            <div className="relative w-full p-2  overflow-hidden rounded-t-lg">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-[20%] md:h-[20%]   sm:h-[20%]        object-cover p-2 transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Stars */}
            <div className="flex justify-start  px-2 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            {/* Brand Name */}
            <p className="text-gray-700 py-1 text-xs md:text-xs sm:text-[10px] px-2 mt-1">
              Banarasee
            </p>

            {/* Product Info */}
            <div className="text-start  px-2">
              <p className="font-medium text-gray-900 text-xs sm:text-[10px] md:text-sm">
                {product.name}
              </p>
              <p className="text-gray-700 py-1 md:mt-1 sm:mt-0 text-xs sm:text-xs">
                {product.price}
              </p>
            </div>

            {/* Add to Cart Button centered at bottom */}
            <div className="flex justify-center my-2 px-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(product);
                }}
                className="bg-yellow-400 text-gray-900 font-semibold text-xs sm:text-sm px-4 py-1 rounded shadow hover:bg-yellow-500 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dress;
