import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';

function Deals({img,title,rating,brand,price,oldPrice}) {
  return (
  
    <div>
        <div className="relative mb-12 group cursor-pointer p-5">
      
      <div className="rounded-2xl overflow-hidden shadow-sm h-60">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
      </div>

    
      <div className="absolute -bottom-20 left-4 right-4 bg-white p-4 rounded-xl shadow-xl border border-gray-50">
        
        {/* Title */}
        <h3 className="font-bold text-[#253D4E] text-sm mb-1 leading-tight min-h-10">
          {title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-1">
          <AiFillStar size={10} className="fill-yellow-400 text-yellow-400" />
          <span className="text-[10px] text-gray-400">({rating})</span>
        </div>
        
        {/* Brand */}
        <p className="text-[11px] text-gray-400 mb-3">
          By <span className="text-[#3BB77E] hover:text-[#FDC040]">{brand}</span>
        </p>

        {/* Price and Add Button  */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-[#3BB77E] font-bold text-lg">${price}</span>
            <span className="text-gray-400 line-through text-[10px]">${oldPrice}</span>
          </div>
          
         {/* shoppingcart logo  */}
          <button className="flex items-center gap-1 bg-[#FF4D4D] text-white px-3 py-1.5 rounded-md font-bold text-xs hover:bg-[#e64444] transition-colors">
            <FiShoppingCart />
            Add
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Deals