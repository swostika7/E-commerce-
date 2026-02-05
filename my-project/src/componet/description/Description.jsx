import React from "react";

const items = [
  {
    image: "/assets/convient.png",
    title: "Convient and Reliable",
    description: "Whether you dine in, take out, or order delivery, our service is convenient, fast, and reliable, making mealtime hassle-free.",
  },
  {
    image: "/assets/variety.png",
    title: "Variety of Options",
    description: "Whether you dine in, take out, or order delivery, our service is convenient, fast, and reliable, making mealtime hassle-free.",
  },
  {
    image: "/assets/burger1.png",
    title: "Eat Burger",
    description: "Whether you dine in, take out, or order delivery, our service is convenient, fast, and reliable, making mealtime hassle-free.",
  },
];

function Description() {
  return (
    <div className="grid grid-cols-2 gap-16 p-5 max-w-6xl">
      {/* image section  */}
      <div className="">
        <img src="/assets/complementry.png" className="object-cover" />
      </div>

      {/* why choose us  */}
      <div className="">
        <h1 className="font-semibold text-5xl">Why People Choose Us?</h1>
        <br />
        <div className="grid grid-rows-3 gap-6 ">
          {items.map((item, i) => (
            <div key={i} className="flex space-x-6 left-4 right-4 bg-white px-4 py-4.5 rounded-xl shadow-xl border border-gray-50">
              <img src={item.image} className="size-10" />
              <div >
                <h1 className="font-bold">{item.title}</h1>
                <p className="text-gray-400 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <br/>
    </div>
  );
}

export default Description;
