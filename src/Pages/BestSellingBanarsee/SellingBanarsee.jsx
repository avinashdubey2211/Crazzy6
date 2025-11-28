import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 

const products = [
  {
    name: "Banarasee Handwoven Broad Border Zari Jaal Design Tissue Saree Blue Pink",
    path: "/card_detail",

    price: "₹6,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_7096_0be3f13d-aa60-4bbc-a23b-f027021ebf56.jpg?v=1703504409",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_71081.jpg?v=1703504442",
  },
  {
    name: "Banarasee Handwoven Broad Border Tissue Saree With Embroidered Floral Buta Pink",
    path: "/card_detail",

    price: "₹7,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_6877.jpg?v=1698917686",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_2307.jpg?v=1706013439",
  },
  {
    name: "Handloom MulM Cotton Hand Block Print Saree Black White",
    path: "/card_detail",

    price: "₹5,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_0151.jpg?v=1711540907",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_0145.jpg?v=1711540907",
  },
  {
    name: "Banarasee Semi Chiffon Saree With Antique Gold Zari Work Maroon",
    path: "/card_detail",

    price: "₹8,499",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_3598_1400x.jpg?v=1690611586",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_3603_b0b4aaa1-dce3-4790-8820-187d0cf3ca8a_1400x.jpg?v=1690611598",
  },
  {
    name: "Banarasee Handwoven Plain Tissue Skirt Border Saree Grey",
    path: "/card_detail",

    price: "₹7,999",
    img: "https://www.banarasee.in/cdn/shop/files/IMG_3260_1400x.jpg?v=1690955457",
    hoverImg:
      "https://www.banarasee.in/cdn/shop/files/IMG_3266_1400x.jpg?v=1690955457",
  },
];

const SellingBanarsee = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 py-12 bg-red-50">
      {/* Title */}

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 sm:mb-4 leading-tight">
        <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
          Best
        </span>{" "}
        <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
          Selling
        </span>{" "}
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Sarees
        </span>{" "}
        <span className="bg-gradient-to-r from-green-500 to-lime-500 bg-clip-text text-transparent">
          From
        </span>{" "}
        <span className="bg-gradient-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
          Banarasee
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-center text-gray-600 mb-8 sm:mb-10 text-sm sm:text-base">
        Only Community love those design !
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {products.map((product, idx) => (
          <div
            key={idx}
            // onClick={() => product.path && navigate(product.path)}
            onClick={() => product.path && navigate(product.path)}
            className="group cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-2xl border border-gray-200 transition-all duration-300 p-3"
          >
            {/* Image Box */}
            <div className="relative w-full overflow-hidden rounded-lg">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-[160px] sm:h-[220px] md:h-[300px] lg:h-[330px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <img
                src={product.hoverImg}
                alt={`${product.name}-hover`}
                className="absolute top-0 left-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>

            {/* Brand */}
            <p className="text-red-700 font-semibold text-xs mt-3">Banarasee</p>

            {/* Product Name */}
            <p className="font-medium text-gray-900 mt-2 text-xs md:text-sm leading-tight min-h-[38px]">
              {product.name}
            </p>

            {/* Price */}
            <p className="text-red-700 font-bold mt-2 text-base">
              {product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellingBanarsee;
   
