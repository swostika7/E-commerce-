import React from 'react'
import { AiFillStar } from 'react-icons/ai';

const Product = ({img,name,rating,price,oldprice}) => {
  return (
    <div className=' flex justify-between p-2'>
    <div className=" bg-white border border-gray-100 rounded-3xl shadow-sm relative font-sans">
      
      {/* Discount  */}
      <div className="absolute top-0 left-0 bg-[#48bb78] text-white text-sm py-2 px-6 rounded-tl-3xl rounded-br-3xl">
   <p>Sales</p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center mt-8 mb-6 relative">
        
        <img 
          src={img}
          className="h-48 object-contain"
        />
      </div>

      {/* Content Section */}
      <div className="">
        <p className="text-gray-400 text-sm">{name}</p><br/>  
        <h3 className="text-sm  text-[#777777] leading-tight">
          {/* {description} */}
        </h3>
        
        {/* Rating */}
     <div className="flex items-center gap-1 mb-1">
               <AiFillStar size={10} className="fill-yellow-400 text-yellow-400" />
               <span className="text-[10px] text-gray-400">({rating})</span>
             </div>

        {/* Price*/}
        <div className="flex items-baseline gap-2 pt-2">
          <span className="text-2xl font-bold text-[#38a169]">{price}</span>
          <span className="text-gray-400 line-through text-lg">{oldprice}</span>
        </div>

        {/* Progress Bar */}
        <div className="pt-2">
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-red-500 h-full w-3/4"></div>
          </div>
          <p className="text-gray-600 text-sm mt-2 font-medium">Sold: 90/120</p>
        </div>

        {/* Button */}
        <button className="w-full mt-4 bg-[#ff4d3d] text-white py-4 rounded-xl font-bold text-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
          Add To Cart
        </button>
      </div>
    </div>
    </div>
  );
};

export default Product