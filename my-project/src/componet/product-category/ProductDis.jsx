import React from "react";
import { AiFillStar } from "react-icons/ai";
import { MdFavoriteBorder } from "react-icons/md";
import { LuEye } from "react-icons/lu";
import { CiLock } from "react-icons/ci";

const product = [
  {
    img: "/assets/Haselnut.png",
    title: "Snacks",
    rating: "⭐⭐⭐⭐⭐(4.5)",
    description: "Best snakes with hazel nut mix pack 200gm",
    price: "$120.25",
  },
   {
    img: "/assets/sweet.png",
    title: "Snacks",
    rating: "⭐⭐⭐⭐⭐(4.5)",
    description: "Best snakes with hazel nut mix pack 200gm",
    price: "$120.25",
  },
   {
    img: "/assets/lemon2.png",
    title: "Snacks",
    rating: "⭐⭐⭐⭐⭐(4.5)",
    description: "Best snakes with hazel nut mix pack 200gm",
    price: "$120.25",
  },
   {
    img: "/assets/lemon.png",
    title: "Snacks",
    rating: "⭐⭐⭐⭐⭐(4.5)",
    description: "Best snakes with hazel nut mix pack 200gm",
    price: "$120.25",
  },
];

function ProductDis() {
  return (
    <div className="p-5">
      <br />
      <div className=" grid grid-cols-4 gap-4 ">
        {/* Product Category  */}
        <div className="bg-gray-100 p-4">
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

        {/* items details  */}
        <div className="col-span-3">
          <div className="grid grid-cols-2 gap-4">
            {/* image part  */}
            <div className="">
              <div>
                <img src="assets/Haselnut.png" />
              </div>
              <div className="grid grid-cols-5 pt-2 gap-2">
                <img src="assets/hasel.png" />
                <img src="assets/sweetnut.png" />
                <img src="assets/trail.png" />
                <img src="assets/whole.png" />
                <img src="assets/premium.png" />
              </div>
            </div>

            {/* details part  */}
            <div>
              <h1 className="font-semibold text-2xl">
                Seeds Of Change Oraganic Quinoa, Brown{" "}
              </h1>
              <br />
              <p className="text-gray-400 ">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Voluptatem nobis itaque laboriosam rem vel distinctio.
              </p>
              <br />
              <hr />
              <br />

              {/* rating  */}
              <div className="flex items-center space-x-2">
                <p className="flex items-center space-x-2">
                  <AiFillStar
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <AiFillStar
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <AiFillStar
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <AiFillStar
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <AiFillStar
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                </p>
                <p className="text-gray-400">(75 Review)</p>
              </div>

              {/* Product Information */}
              <div className="mt-4 space-y-2 text-sm">
                {[
                  ["Brand", "ESTA BETTERU CO"],
                  ["Flavour", "Super Saver Pack"],
                  ["Diet Type", "Vegetarian"],
                  ["Weight", "200 Grams"],
                  ["Speciality", "Gluten Free, Sugar Free"],
                  ["Info", "Egg Free, Allergen-Free"],
                  ["Items", "1"],
                ].map(([label, value]) => (
                  <div key={label} className="flex">
                    <span className="w-28 font-medium text-gray-700">
                      {label}
                    </span>
                    <span className="text-gray-500">: {value}</span>
                  </div>
                ))}
              </div>

              {/* Price */}
              <div className="mt-6 flex items-end gap-3">
                <span className="text-2xl font-bold text-red-500">$120.25</span>
                <span className="text-sm text-gray-400 line-through">
                  $123.25
                </span>
              </div>
              <br />

              {/* size and Weight  */}
              <div className="flex gap-2">
                <h2 className="font-semibold text-xl">Size/Weight :</h2>
                <div className="flex gap-2">
                  {["50 kg", "80 kg", "120 kg", "200 kg"].map((kg) => (
                    <span
                      key={kg}
                      className="border px-4 py-1 rounded text-gray-500 text-sm hover:bg-gray-50 cursor-pointer"
                    >
                      {kg}
                    </span>
                  ))}
                </div>
              </div>
              <br />

              {/* add to cart  */}
              <div className="flex space-x-3">
                {/* one  */}
                <div className="pt-2 pb-2 pl-4 pr-4 rounded-md border border-gray-400">
                  <p className="font-bold">1</p>
                </div>
                {/* plus minus  */}
                <div className="flex flex-col text-center space-y-2">
                  <span className="h-4 w-4  rounded-sm border border-gray-400">
                    <p className="">+</p>
                  </span>
                  <span className="h-4 w-4 rounded-sm border border-gray-400">
                    <p>-</p>
                  </span>
                </div>

                {/* add to cart  */}
                <div className="pt-2 pb-2 pl-4 pr-4  bg-red-600 rounded-md text-white font-semibold">
                  <p>Add To Cart</p>
                </div>
                {/* Fav  */}
                <div className="pt-2 pb-1.5 pl-3 pr-3 rounded-md border border-gray-400">
                  <p>
                    <MdFavoriteBorder size={20} className="font-bold" />
                  </p>
                </div>
                {/* eye  */}
                <div className="pt-2 pb-1.5 pl-3 pr-3 rounded-md border border-gray-400 text-center">
                  <p>
                    <LuEye size={20} className="font-bold" />
                  </p>
                </div>
              </div>
            </div>
          </div>
          <br />

          {/* description  */}
          <div className="border border-gray-300 rounded-md ">
            <div className="font-semibold flex items-center space-x-3 p-4">
              <p className="text-red-600">Description</p>
              <p>Information</p>
              <p>Review</p>
            </div>
            <div className="p-4">
              <hr className="text-gray-300" />
            </div>
            <br />
            {/* text  */}
            <div className="pl-4 text-gray-400">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt
                placeat cum minima est odio eaque ipsum quibusdam soluta
                mollitia sapiente perspiciatis, incidunt non sint culpa autem,
                voluptate nihil enim molestiae numquam esse? Illo, ullam eius
                dolor at minima corrupti adipisci qui quisquam. Nesciunt nisi
                doloribus voluptatibus ad iusto harum repellendus facere fugiat
                quaerat velit, quam voluptatum quas beatae ex vitae repellat
                asperiores illum deserunt placeat, enim libero voluptate
                delectus. Nostrum, repellendus sunt! Voluptate, vitae odit aut
                quibusdam repudiandae magni. Iste illo repellendus accusantium.
                Harum similique nihil repellendus atque eaque, neque cumque,
                corporis natus explicabo dignissimos magnam sed at delectus
                aliquam.
              </p>
            </div>
            <br />

            <h1 className="font-semibold p-4">Packing and Delivery</h1>
            <div className="p-4">
              <hr className="text-gray-300" />
            </div>
            <br />
            <p className="pl-4 pb-4 text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Laboriosam ut facilis reiciendis magni alias optio impedit
              sapiente assumenda possimus porro! Inventore explicabo sint
              cumque, asperiores odio, praesentium aliquid delectus voluptate
              maxime animi, nam corporis exercitationem.
            </p>
          </div>
        </div>
      </div>
      <br />

      {/* popular product  */}
      <div>
        <div className="text-center">
          <h1 className="font-bold text-xl">Popular Products</h1>
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti
            odio voluptatum illo pariatur distinctio.
            <br /> Deserunt, laborum impedit quasi consequatur.
          </p>
        </div>

        {/* product item  */}
        <div className="grid grid-cols-4 gap-2">
          {product.map((item,i) =>(
          <div className="gap-2 p-5 ">
            <div className="border border-gray-100 rounded-sm">
              <div className="p-3 space-y-4">
                <div className="relative bg-gray-200 rounded-sm ">
                  <img src={item.img} />
                  <div className="absolute -bottom-4 right-1/2">
                    <div className="bg-gray-300 p-2.5 rounded-full ml-4">
                      <CiLock className="h-4" />
                    </div>
                  </div>
                </div>

                {/* product description  */}
                <div className="text-center flex flex-col space-y-2 ">
                  <p className="text-gray-400">{item.title}</p>
                  <p>{item.rating}</p>
                  <h2 className="text-xl font-semibold">
                    {item.description}
                  </h2>

                  <div>
                    <span className="text-xl font-bold text-red-500">
                      {item.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      $123.25
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          ))};
        </div>
      </div>
    </div>
  );
}

export default ProductDis;
