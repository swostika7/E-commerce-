import React from "react";
import { FiSend } from "react-icons/fi";

function Banner() {
  return (
    <div>
      {/* Image  */}
      <div className="relative">
        <img src="/assets/banner.png" alt="banner" />
        <div className=" absolute left-20 top-20 space-y-4 ">
          <h1 className="font-semibold px-4 text-white text-3xl">
            Stay home & get your daily
            <br />
            needs from our shop
          </h1>
          <p className="text-sm text-gray-300 px-4  ">
            Start You'r Daily Shopping with{" "}
            <span className="text-green-700">Nest Mart</span>{" "}
          </p>

            {/* email section  */}
          <div className=" flex justify-between items-center border-2 border-emerald-200 rounded-full  bg-white">
            <div className=" items-center border-l border-emerald-100 px-4">
              <FiSend className="text-[#838383]"/>
            </div>

            {/*  Text Input */}
            <input
              type="text"
              placeholder="Your email address"
              className=" text-center outline-none text-gray-600 placeholder-gray-400"
            />

            {/*  Category*/}
         
              <div className="border-l border-emerald-100 bg-red-600 rounded-full p-2 font-bold text-white">
                <p>Subscribe</p>
              </div>
           
          </div>
        </div>

      
      </div>
    </div>
  );
}

export default Banner;
