import React from "react";
import { RiFacebookLine } from 'react-icons/ri'
import { SiTwitter } from 'react-icons/si'
import { FiGlobe } from 'react-icons/fi'
import { FaInstagram } from 'react-icons/fa'

function Blog() {
  // data for left side
  const categories = [
    { name: "Milks & Dairies", count: 18 },
    { name: "Sea Food", count: 34 },
    { name: "Fresh Fruit", count: 52 },
    { name: "Pet Food", count: 82 },
    { name: "Meat Food", count: 32 },
  ];

  const tags = ["Vegetables", "Juice", "Meat Food", "Cabbage", "Organic Food"];

  return (
    <div>
      <div className="bg-gray-50 min-h-screen font-sans">
        {/* Header Banner */}
        <header className="bg-red-500 text-white p-6 flex justify-between items-center px-10">
          <h1 className="text-2xl font-bold">Blog Details</h1>
          <p className="text-sm">Home - Blog Details</p>
        </header>

        {/* Main Container */}
        <main className="max-w-7xl mx-auto py-10 px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          
          {/* Left Column */}
          <section className="lg:col-span-2 space-y-6 bg-white p-6 rounded shadow-sm">
            <img
              src="/assets/blog1.png"
              alt="Main Food"
              className="w-full rounded-lg object-cover"
            />

            <div className="flex gap-4 text-sm text-gray-500">
              <span className="text-red-500 font-semibold">By Admin</span>
              <span>| 07 Comments</span>
              <span>| Sept 09, 2024</span>
            </div>

            <h2 className="text-3xl font-bold text-gray-800">
              Health Benefits of a Raw Food
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Molestias, dolorum! Provident, error! Libero, voluptates.
            </p>

            {/* Two-Image Gallery Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <img
                src="/assets/blog2.png"
                alt="Juice"
                className="rounded-lg w-full"
              />
              <img
                src="/assets/blog3.png"
                alt="Ingredients"
                className="rounded-lg w-full"
              />
            </div>

            {/* paragraph Section */}
            <div className="border-l-4 border-red-500 bg-gray-50 p-6 italic text-gray-700">
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
              at porttitor sem."
              <br />
              <span className="text-red-500 font-bold not-italic block mt-2">
                - John Martin
              </span>
            </div>
            
            <div className="max-w-4xl mx-auto p-4 space-y-8 font-sans">
      
      {/*  Box */}
      <div className="relative border border-gray-100 rounded-lg p-8 bg-white shadow-sm">
        <p className="text-gray-600 leading-relaxed mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat repellat earum architecto 
          odit soluta quas odio distinctio quae numquam? Quaerat nulla blanditiis possimus quae.
        </p>
        <h4 className="text-red-500 font-bold text-lg">John martin</h4>
        
        {/*  Icon */}
        <div className="absolute bottom-6 right-8 text-red-300 opacity-50">
          
        </div>
      </div>

      {/* Text */}
      <p className="text-gray-500 text-sm leading-relaxed">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores officia magni explicabo 
        fuga molestiae architecto ipsa excepturi laudantium molestias, assumenda vel fugiat hic exercitationem.
      </p>

      {/*  Social Media */}
      <div className="flex flex-col md:flex-row justify-between items-center border border-gray-100 rounded-lg p-4 gap-4">
        <div className="flex gap-2">
            {['Cabbage', 'Appetizer', 'Meat Food'].map((tag) => (
                <span key={tag} className="border px-4 py-1 rounded text-gray-500 text-sm hover:bg-gray-50 cursor-pointer">
                {tag}
                </span>
            ))}
        </div>
        
        {/* social media icons  */}
        <div className="flex gap-3 ">
         <div className='bg-white h-5 w-5 border border-gray-300'><RiFacebookLine/></div>
                <div className='bg-white h-5 w-5 border border-gray-300'><SiTwitter/></div>
                <div className='bg-white h-5 w-5 border border-gray-300'><FiGlobe/></div>
                <div className='bg-white h-5 w-5 border border-gray-300'><FaInstagram /></div>
        </div>
      </div>

    
      <div className="flex justify-center items-center gap-0 overflow-hidden rounded-md border w-fit mx-auto">
        <button className="px-4 py-2 border-r text-gray-400 hover:bg-gray-50">Previous</button>
        <button className="px-4 py-2 border-r bg-red-500 text-white">1</button>
        <button className="px-4 py-2 border-r text-gray-600 hover:bg-gray-50">2</button>
        <button className="px-4 py-2 border-r text-gray-600 hover:bg-gray-50">3</button>
        <button className="px-4 py-2 text-gray-400 hover:bg-gray-50">Next</button>
      </div>

    </div>
          </section>

          {/* Right Column*/}
          <section className="space-y-8">
            {/* Search Bar */}
            <div className="flex">
              <input
                type="text"
                placeholder="Search here"
                className="border p-2 w-full rounded-l outline-none"
              />
              <button className="bg-red-500 text-white px-4 py-2 rounded-r">
                Q
              </button>
            </div>

            {/* Categories */}
            <div className="bg-white p-6 rounded shadow-sm">
              <h3 className="font-bold border-b pb-2 mb-4">Category</h3>
              <ul className="space-y-3">
                {categories.map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between border p-2 rounded text-gray-600 hover:bg-red-50 text-sm"
                  >
                    <span>{item.name}</span>
                    <span>({item.count})</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* recent post  */}

            <div>
              <h3 className="font-bold border-b pb-2 mb-4">Recent Post</h3>
              <div className="border border-gray-400 rounded-xl">
                <img
                  src="/assets/blog1.png"
                  alt="recent-post"
                  className="rounded-2xl p-3"
                />
                <br />
                <p className="text-red-500 text-center">Sep 09, 2023</p>
                <h3 className="font-bold pb-2 text-center">
                  10 Tasty Organic Fruit choose
                </h3>
                <p className="text-gray-400 text-center">
                  Lorem ipsum dolor sit amet consectetur.
                </p>
              </div>
            </div>

            {/* latest gallery  */}
            <div className="grid grid-cols-3 gap-2">
                <img src="/assets/l1.png"  alt="latest-image 1" />
                <img src="/assets/l2.png"  alt="latest-image 2" />
                <img src="/assets/l3.png"  alt="latest-image 3" />
                <img src="/assets/l4.png"  alt="latest-image 4" />
                <img src="/assets/L5.png"  alt="latest-image 5" />
                <img src="/assets/L6.png"  alt="latest-image 6" />

            </div>

            {/* Tags */}
            <div className="bg-white p-6 rounded shadow-sm">
              <h3 className="font-bold border-b pb-2 mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="border px-3 py-1 text-xs rounded text-gray-500 hover:bg-red-500 hover:text-white cursor-pointer transition"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Blog;
