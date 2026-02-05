import React from "react";

function Items({ img, name, dishes }) {
  return (
    <div>
      {/* second section */}
      <div
        className="w-full bg-white rounded-xl shadow-md p-4 sm:p-5 md:p-6 flex flex-col items-center text-center">
        <div
          className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-yellow-100 rounded-full flex items-center justify-center
            mb-3 sm:mb-4 ">
          <img
            src={img}
            alt={name}
            className=" w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain"
          />
        </div>

        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">
          {name}
        </h3>

        <p className="text-xs sm:text-sm text-gray-500">{dishes}</p>
      </div>
    </div>
  );
}

export default Items;
