import React from "react";
import { CiLock } from "react-icons/ci";

function AllProduct({ img, title, rating, description, price }) {
  
  return (
    <div className="gap-2 p-5 ">
      <div className="border border-gray-100 rounded-sm">
        <div className="p-3 space-y-4">
          <div className="relative bg-gray-200 rounded-sm ">
            <img src={img} />
            <div className="absolute -bottom-4 right-1/2">
              <div className="bg-gray-300 p-2.5 rounded-full ml-4">
                <CiLock className="h-4" />
              </div>
            </div>
          </div>

          {/* product description  */}
          <div className="text-center flex flex-col space-y-2 ">
            <p className="text-gray-400">{title}</p>
            <p>⭐⭐⭐⭐⭐({rating})</p>
            <h2 className="text-xl font-semibold">{description.split(".")[1]}</h2>
        
            <div>
              <span className="text-xl font-bold text-red-500">{price}</span>
              <span className="text-sm text-gray-400 line-through">
                $123.25
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllProduct;
