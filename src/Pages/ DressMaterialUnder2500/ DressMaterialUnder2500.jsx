import React from "react";

const DressMaterialUnder2500 = () => {
  const products = [
    {
      name: "Banarasee cotton silk salwar kameez fabric with dupatta set resham work green",
      price: "₹6,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_3074_81fbeade-f7c8-4609-bb3f-4f9d856d7966_360x.jpg?v=1749021942",
    },
    {
      name: "Banarasee cotton silk salwar kameez fabric with dupatta set resham work maroon ",
      price: "₹7,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_3159_360x.jpg?v=1749016874",
    },
    {
      name: "Banarasee cotton silk salwar kameez fabric with dupatta set resham work maroon",
      price: "₹5,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_3238_c06adf33-dc18-4bf6-b89c-a7b23e598660_360x.jpg?v=1749015105",
    },
    {
      name: "Banarasee cotton silk salwar kameez fabric with dupatta set resham work green",
      price: "₹8,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_3300_6a412f7a-7e74-4d0d-8fe0-b786fb760e71_360x.jpg?v=1749013734",
    },
    {
      name: "Banarasee cotton silk salwar kameez fabric with dupatta set resham work violet",
      price: "₹7,999",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_3334_f1f4bc7e-2fe1-43f2-ba2f-daabe02927a6_360x.jpg?v=1749013240",
    },
  ];

  const handleAddToCart = (product) => {
    console.log("Added to cart:", product.name);
  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-purple-200">
      {/* Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 text-purple-700">
        Dress Materials Under 2500
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="group  relative cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-500 overflow-hidden"
          >
            {/* Image */}
            <div className="relative p-2 w-full overflow-hidden ">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-fit sm:h-[180px] md:h-full object-cover "
              />
            </div>

            {/* Brand */}
            <p className="text-pink-600 font-semibold mt-3 px-4 text-xs sm:text-xs">
              Banarasee
            </p>

            {/* Product Info */}
            <div className="px-4 mt-1">
              <p className="font-semibold text-gray-800 text-[10px] sm:text-[10px] md:text-xs mb-1">
                {product.name}
              </p>
              <p className="text-purple-700  text-[11px]  sm:text-xs  font-bold">{product.price}</p>
            </div>

            {/* Add to Cart Button */}
            <div className="flex justify-center  mb-2 px-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(product);
                }}
                className="mt-3 w-full bg-purple-700 text-white py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg hover:bg-gray-800 transition
              "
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

export default DressMaterialUnder2500;
