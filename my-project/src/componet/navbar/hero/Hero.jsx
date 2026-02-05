import React from "react";
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <img
        src="/assets/noddles.png"
        alt="home"
        className="w-full h-75 sm:h-100 lg:h-130 object-cover"
      />

      {/* Overlap Content */}
      <div className="absolute inset-0 flex items-center gap-5 justify-between ">
        <div className="h-10 w-10 bg-gray-200 rounded-full p-3">
          <IoIosArrowBack />
        </div>
        
          <div className="h-10 w-10 bg-gray-200 rounded-full p-3">
          <Link to="/register">  <IoIosArrowForward /></Link>
          </div>
        
      </div>

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Left Text */}
          <div className="text-white text-center lg:text-left">
            <p className="text-gray-300 text-sm sm:text-base mb-2">
              Super Delicious
            </p>

            <h1 className="font-serif font-bold leading-tight text-2xl sm:text-4xl lg:text-5xl mb-4">
              THE BEST WAY TO <br className="hidden sm:block" />
              STUFF YOUR <br className="hidden sm:block" />
              WALLET.
            </h1>

            <p className="text-gray-300 text-sm sm:text-base">
              Today's Best Deal
            </p>
          </div>

          {/* Discount Badge */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/assets/fifty.png"
              alt="discount"
              className="w-20 sm:w-28 lg:w-36"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
