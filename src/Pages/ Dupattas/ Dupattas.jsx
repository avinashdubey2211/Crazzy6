

import React from "react";
// import { FaHeart } from "react-icons/fa";

const Dupattas = () => {
  const products = [
    {
      name: "Banarasee art silk dupatta with hand embroidered motifs brown ",
      price: "₹6,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_1950_360x.jpg?v=1688795223",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_1949_360x.jpg?v=1688795223",
    },
    {
      name: "Banarasee cotton silk gichha work dupatta brown",
      price: "₹7,499",
      img: "https://www.banarasee.in/cdn/shop/files/IMG_2012_360x.jpg?v=1688790104",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/files/IMG_2014_360x.jpg?v=1688790104",
    },
    {
      name: "Art silk jaal design dupatta green 4",
      price: "₹5,499",
      img: "https://www.banarasee.in/cdn/shop/products/DSC_0213_bbd11271-9f50-4f02-9f44-b620e2c6758d_360x.jpg?v=1679312561",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/products/DSC_0216_7749ff34-fff6-4e58-badb-ea7f11490728_360x.jpg?v=1679312561",
    },
    {
      name: "Banarasee pure desi tussar silk block print dupatta beige",
      price: "₹8,499",
      img: "https://www.banarasee.in/cdn/shop/products/IMG_6259_360x.jpg?v=1678446614",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/products/IMG_6261_360x.jpg?v=1678446614",
    },
    {
      name: "Banarasee pure gajji silk patola design dupatta yellow",
      price: "₹7,999",
      img: "https://www.banarasee.in/cdn/shop/products/DSC_0370_f2070717-a738-4679-820d-63be19581f68_360x.jpg?v=1671105076",
      hoverImg:
        "https://www.banarasee.in/cdn/shop/products/DSC_0367_b97e2583-b74d-4fac-9fac-1d33fef52c72_360x.jpg?v=1671105076",
    },
  ];

  return (
    <div className="w-full px-3 sm:px-6 md:px-10 py-10 bg-gray-50">
      {/* Title */}
      <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-center mb-2">
        You must have Dupattas this season
      </h1>

      <p className="text-center text-gray-600 mb-8 text-xs sm:text-base">
        Embellish your ethnic look with these best sellers
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="group bg-white rounded-xl p-3 shadow-[0_4px_10px_rgba(0,0,0,0.12),0_-2px_6px_rgba(0,0,0,0.06),4px_0_6px_rgba(0,0,0,0.08),-4px_0_6px_rgba(0,0,0,0.08)]
            hover:shadow-[0_8px_20px_rgba(0,0,0,0.20),0_-4px_10px_rgba(0,0,0,0.10),6px_0_12px_rgba(0,0,0,0.12),-6px_0_12px_rgba(0,0,0,0.12)]
            transition duration-300 cursor-pointer"
          >
            <div className="relative w-full overflow-hidden rounded-lg">
              {/* Wishlist Icon */}
              {/* <button className="absolute right-2 top-2 bg-white p-1.5 sm:p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition">
                <FaHeart size={15} className="sm:size-16" />
              </button> */}

              {/* Images */}
              <img
                src={product.img}
                className="w-full h-[170px] xs:h-[200px] sm:h-[180px] md:h-[250px] object-cover rounded-lg transition-transform duration-500 group-hover:scale-105"
                alt={product.name}
              />
              <img
                src={product.hoverImg}
                className="absolute top-0 left-0 w-full h-[170px] xs:h-[200px] sm:h-[180px] md:h-[250px] object-cover rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                alt="hover"
              />
            </div>

            {/* Product Info */}
            <p className="text-gray-700 pt-3 text-[10px] sm:text-xs">
              Banarasee
            </p>

            <p className="text-gray-900 font-medium text-xs sm:text-sm mt-1 line-clamp-2">
              {product.name}
            </p>

            <p className="text-gray-700 font-semibold mt-2 text-xs sm:text-sm">
              {product.price}
            </p>

            {/* Add to Cart Button */}
            <button className="mt-3 w-full bg-black text-white py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg hover:bg-gray-800 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dupattas;
