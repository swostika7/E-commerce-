import React from "react";
import PromoCard from "./PromoCard";
// import ProductCard from "./ProductCard";
import Product from "./Product";
import { Link } from "react-router-dom";

function DailyBestSells() {
  return (
    <div className="max-w-7xl mx-auto container px-6 py-10">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Daily Best Sells</h2>
        <div className="text-sm text-gray-500 flex gap-4">
          <span className="text-green-600 font-semibold">Featured</span>
          <span>Popular</span>
          <span>New added</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex gap-2">
        <PromoCard />
       <Link to ="productdis"> <Product/></Link>
        

        {/* <div className="flex gap-6">
          <Product discount={"Save 10%"} img={"/assets/coconut.png"} name={"Coconut"} price={"Rs 100"} />
          <Product discount={"Sale"} img={"/assets/coconut.png"} name={"Coconut"} price={"Rs 100"}/>
          <Product discount={"Save 10%"} img={"/assets/coconut.png"} name={"Coconut"} price={"Rs 100"}/>
          <Product discount={"Save 10%"} img={"/assets/coconut.png"} name={"Coconut"} price={"Rs 100"}/>
        </div> */}
      </div>
    </div>
  );
}

export default DailyBestSells;
