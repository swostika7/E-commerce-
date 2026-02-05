import React from "react";
import { MdGridOn } from "react-icons/md";
import { TbLayoutGridRemove } from "react-icons/tb";
import { MdKeyboardArrowDown } from "react-icons/md";
import ShopProduct from "./ShopProduct";

function Shop() {
  return (
    <div>
      <div className="font-sans p-5">
        {/* Red header  */}
        <div className="bg-red-500 text-white p-4 flex justify-between items-center px-10">
          <h1 className="font-bold">Shop</h1>
          <p className="text-sm">Home - Shop</p>
        </div>
        <br />

        {/* product detail section  */}
        <div className=" grid grid-cols-4 ">
          {/* product Category  */}
          <div className="bg-gray-100 w-68 p-4">
            <h1 className="font-semibold">Product Category</h1>
            <br />
            <hr className="text-gray-300" />
            <br />

            {/* mark product  */}
            <div className="flex flex-col gap-3">
              {/* juice and drinks  */}
              {/* {prod.map((item,i)=>{ */}
              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-11.5">
                  <p>Juice and drinks</p>
                  <p>[20]</p>
                </div>
              </div>
              {/* })} */}

              {/* dairy and milk  */}
              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-14">
                  <p>Dairy and Milk</p>
                  <p>[20]</p>
                </div>
              </div>

              {/* snack and spice  */}
              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-11">
                  <p>Snack and Spice</p>
                  <p>[20]</p>
                </div>
              </div>
            </div>
            <br />

            {/* filter  */}
            <h1 className="font-semibold">Filter By Price</h1>
            <br />
            <hr className="text-gray-300" />
            <br />

            {/* progress bar  */}
            <div className="">
              <div className="w-full bg-gray-400 h-1.5 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-3/4"></div>
              </div>
              <br />
              <p className="font-bold">
                Price :<span className="text-gray-400">$20-$250</span>{" "}
              </p>
            </div>
            <br />

            {/* filter button  */}
            <div className="bg-red-600 h-10 w-20 rounded-sm  ">
              <p className="text-white p-2 text-center font-semibold">Filter</p>
              <br />
            </div>
            <br />

            <h1 className="font-semibold">Project Category</h1>
            <br />
            <hr className="text-gray-300" />
            <br />

            {/* colors  */}
            <div className="flex flex-col gap-3">
              {/* juice and drinks  */}
              {/* {prod.map((item,i)=>{ */}
              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-30">
                  <p>Blue</p>
                  <div className="h-5 w-5 border-blue-500 rounded-sm border bg-blue-500"></div>
                </div>
              </div>
              {/* })} */}

              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-26">
                  <p>Yellow</p>
                  <div className="h-5 w-5 border-yellow-500 rounded-sm border bg-yellow-500"></div>
                </div>
              </div>

              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-30.5">
                  <p>Red</p>
                  <div className="h-5 w-5 border-red-500 rounded-sm border bg-red-500"></div>
                </div>
              </div>

              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-27">
                  <p>Green</p>
                  <div className="h-5 w-5 border-green-500 rounded-sm border bg-green-500"></div>
                </div>
              </div>
            </div>
            <br />

            {/* Weight  */}
            <h1 className="font-semibold">Weight</h1>
            <br />
            <hr className="text-gray-300" />
            <br />
            <div className="flex flex-col gap-3">
              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-30">
                  <p>2kg Pack</p>
                </div>
              </div>

              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-30">
                  <p>20kg Pack</p>
                </div>
              </div>

              <div className=" flex gap-2">
                <div className="h-5 w-5 bg-white rounded-sm border border-gray-300"></div>
                <div className="flex gap-30">
                  <p>30kg Pack</p>
                </div>
              </div>
            </div>
            <br />

            {/* Products tags  */}
            <h1 className="font-semibold">Products Tages</h1>
            <br />
            <hr className="text-gray-300" />
            <br />
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                <div className="bg-white h-8 w-fit p-1 rounded border border-gray-300">
                  <p>Vegetables</p>
                </div>
                <div className="bg-white h-8 w-fit p-1 rounded border border-gray-300">
                  <p>Juice</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-white h-8 w-fit p-1 rounded border border-gray-300">
                  <p>Food</p>
                </div>
                <div className="bg-white h-8 w-fit p-1 rounded border border-gray-300">
                  <p>Dry Fruits</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="bg-white h-8 w-fit p-1 rounded border border-gray-300">
                  <p>Vegetables</p>
                </div>
                <div className="bg-white h-8 w-fit p-1 rounded border border-gray-300">
                  <p>Juice</p>
                </div>
              </div>
            </div>
          </div>

          {/* items section  */}
          <div className="col-span-3">
            <div className="flex justify-between items-center bg-gray-100 w-full  rounded-sm p-2">
              {/* left side  */}
              <div className=" flex items-center space-x-2">
            
               <div className="bg-red-500 p-3 rounded-sm h-full">
                <MdGridOn  className="text-white"/>
               </div>

               <div className="bg-white border border-gray-300 p-3 rounded-sm h-full">
                <TbLayoutGridRemove/>
               </div>


               
                <p className="text-gray-400 p-3">We found 29 items for you!</p>
              </div>
              {/* right side  */}
               <div className="bg-white p-2 rounded-sm">
                 <p className="flex items-center text-gray-400">Sort By : Feature <MdKeyboardArrowDown/> </p>
               </div>
            </div>

           {/* Get all product  */}

           <div>
            <div className="">
                <ShopProduct/>
            </div>

           </div>
          </div>


        </div>
      </div>
    </div>
  );
}

export default Shop;
