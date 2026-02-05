import React from 'react'
import { BiUser, BiSearch } from 'react-icons/bi'
import { GrFavorite } from 'react-icons/gr'
import { FiShoppingCart } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function Search() {
  return (
    <div className="w-full border-b border-gray-300 bg-white h-16 flex justify-between items-center">
      <div className="max-w-7xl mx-auto px-4 py-4">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-center">

          {/* LOGO */}
          <div className="flex justify-center lg:justify-start">
           <Link to = "/"><img
              src="/assets/logo.png"
              alt="logo"
              className="h-12 w-auto object-contain"
            /></Link>
          </div>

          {/* SEARCH BAR */}
          <div className="flex items-center w-full max-w-2xl mx-auto border border-emerald-300 rounded-md overflow-hidden h-11">

            {/* Input */}
            <input
              type="text"
              placeholder="Search for items"
              className="flex-1 px-4 text-sm outline-none text-gray-700 placeholder-gray-400"
            />

            {/* Category */}
            <div className="hidden md:flex items-center border-l border-emerald-200 px-3">
              <select className="bg-transparent outline-none text-sm cursor-pointer">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Grocery</option>
              </select>
            </div>

            {/* Button */}
            <button className="bg-[#252525] px-4 h-full text-white hover:bg-black transition">
              <BiSearch size={18} />
            </button>
          </div>

          {/* USER ACTIONS */}
          <div className="flex justify-center lg:justify-end gap-6 text-sm font-semibold">

            <div className="flex items-center gap-2 cursor-pointer">
              <BiUser size={18} />
              <Link to ="/login"><span className="hidden sm:inline">Account</span></Link>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <GrFavorite size={16} />
              <span className="hidden sm:inline">Wishlist</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer">
              <FiShoppingCart size={18} />
              <span className="hidden sm:inline">Cart</span>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Search
