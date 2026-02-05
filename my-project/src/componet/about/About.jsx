import React from "react";

const features = [
  {
    title: "Product Packing",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
  },
  {
    title: "24X7 Support",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
  },
  {
    title: "Delivery in 5 Days",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
  },
  {
    title: "Payment Secure",
    desc: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
  },
];
function About() {
  return (
    <div>
      <div className="font-sans text-gray-800">
        {/* Red Header */}
        <div className="bg-red-500 text-white p-4 flex justify-between items-center px-10">
          <h1 className="font-bold">About Us</h1>
          <p className="text-sm">Home - About Us</p>
        </div>

        {/* Main Content Section */}
        <div className="max-w-6xl mx-auto p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Text Content */}
            <div>
              <h2 className="text-3xl font-bold mb-6">About The Carrot</h2>
              <div className="space-y-4 text-gray-500 text-sm leading-relaxed">
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Ratione, recusandae necessitatibus quasi incidunt alias
                  adipisci pariatur earum iure beatae assumenda rerum quod.
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut
                  vitae rerum cum accusamus magni consequuntur architecto, ipsum
                  deleniti expedita doloribus suscipit voluptatum eius
                  perferendis amet!.
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Accusantium, maxime amet architecto est exercitationem optio
                  ea maiores corporis beatae.
                </p>
              </div>

              {/* Stats*/}
              <div className="mt-10 bg-gray-50 p-8 rounded-lg flex justify-between text-center border border-gray-100">
                <div>
                  <h3 className="text-3xl font-bold text-red-500">0.1k</h3>
                  <p className="text-gray-600 font-medium">Vendors</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-red-500">23k</h3>
                  <p className="text-gray-600 font-medium">Customers</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-red-500">2k</h3>
                  <p className="text-gray-600 font-medium">Products</p>
                </div>
              </div>
            </div>

            {/* image side  */}
            <div className="hidden md:block">
              <img src="/assets/about.png" alt="about-image" />
            </div>
          </div>

          {/*  Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-lg text-center border border-gray-100 hover:shadow-md transition"
              >
                <div className="w-12 h-1 bg-green-200 mx-auto mb-4"></div>
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-xs text-gray-500 leading-tight">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
