import React from "react";

function PromoCard() {
  return (
    <div className="w-84 rounded-xl text-white h-1/2 flex flex-col justify-between relative ">
      <img src="/assets/daily.png" className="h-full w-full"/>
      <div className="absolute left-10 mt-20 font-bold">
        <h3 className=" text-4xl">
          Bring nature <br/>into your <br/>home
        </h3>
      </div>

      <button className="bg-red-500 text-white text-sm px-4 py-2 rounded-md absolute ml-20 left-10 mt-20  ">
        Shop Now
      </button>

    </div>
  );
}

export default PromoCard;
