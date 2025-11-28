import React from "react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    name: "Hanarasee Handloom satin hand dyed saree with mirror work blush pink yellow",
    path: "/card_detail",
    price: "₹6,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0580_c1c2a33b-2e91-432a-97a4-b457ec4688bd.jpg?v=1760868877",
    hoverImg: "https://www.banarasee.in/cdn/shop/files/IMG_0591_f644f953-084c-408d-a7e4-cf0b91defbbc.jpg?v=1760868877",
  },
  {
    name: "Banarasee Handloom Satin Hand dyed Saree With-mirror work yellow (dual-tone)",
    path: "/card_detail",
    price: "₹5,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0612_7f9543d0-ae1f-4e85-9dbc-2224490c344a.jpg?v=1760868369",
    hoverImg: "https://www.banarasee.in/cdn/shop/files/IMG_0615_bdaa58d1-3038-473b-8cfa-334edf62844d.jpg?v=1760868369",
  },
  {
    name: "Banarasee Handloom Satin Hand Dyed Saree With Mirror Work Light Yellow Light Blue",
    path: "/card_detail",
    price: "₹7,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0596_f470a765-82f3-43e3-adda-1690f82d629d.jpg?v=1760866225",
    hoverImg:"https://www.banarasee.in/cdn/shop/files/IMG_0599_e9d5bae7-b68c-4285-a5e4-e096dc815db1.jpg?v=1760866225",
  },
  {
    name: "Banarasee Handloom Satin Hand Dyed Saree With Mirror Work Light Yellow Light Pink",
    path: "/card_detail",
    price: "₹8,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0624_5f791440-d158-430f-bffd-3a421fee8c19.jpg?v=1760864807",
    hoverImg: "https://www.banarasee.in/cdn/shop/files/IMG_0629_83518389-1da8-4d08-925e-3c019e0c7a82.jpg?v=1760864807",
  },
  {
    name: "Banarasee Handwoven Tissue Saree With Zari Thread Work Gold",
    path: "/card_detail",
    price: "₹9,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0745_16c9ce45-7598-47f6-ae9a-4f1c3226a67b.jpg?v=1760863580",
    hoverImg:"https://www.banarasee.in/cdn/shop/files/IMG_0752_90f71c22-dd9c-4ef1-9161-5eb5e4a44afa.jpg?v=1760863580",
  },
];

const NewArrivals = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-gray-400">
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2">
        New Arrivals
      </h1>

      <p className="text-center text-gray-600 mb-8 text-sm sm:text-base">
        Fresh Session | New Design | Latest Trend
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {products.map((product, idx) => (
          <div
            key={idx}
            onClick={() => navigate(product.path)}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group px-2 py-2"
          >
            <div className="relative w-full overflow-hidden rounded-lg bg-white flex items-center justify-center">
              <img
                src={product.img}
                alt={product.name}
                className="
      w-full top-0 
      h-[180px]          /* Mobile */
      sm:h-[220px]       /* Small Devices */
      md:h-[260px]       /* Tablet */
      lg:h-[300px]       /* Laptop */
      object-contain 
      transition-transform 
      duration-500 
      group-hover:scale-105
    "
              />

              <img
                src={product.hoverImg}
                alt={`${product.name}-hover`}
                className="
      absolute top-0 left-0 
      w-full 
      h-[180px] 
      sm:h-[240px] 
      md:h-[260px] 
      lg:h-[300px]
      object-contain
      opacity-0 
      transition-opacity 
      duration-500 
      group-hover:opacity-100
    "
              />
            </div>

            {/* Name */}
            <p className="text-start px-2 mt-3 font-medium text-gray-900 text-[10px] md:text-sm">
              {product.name}
            </p>

            {/* Price */}
            <p className="text-start px-2 mt-1 font-semibold text-red-700 text-xs sm:text-sm">
              {product.price}
            </p>
            {/* Button (center bottom) */}
            <div className="flex justify-center mt-4 mb-2">
              <button className="bg-gradient-to-r from-red-600 to-red-800 text-white text-xs sm:text-sm px-4 py-2 rounded-lg shadow-md hover:scale-105 transition-transform">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewArrivals;
