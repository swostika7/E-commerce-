
import React, { useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { BiPhone } from 'react-icons/bi';
import { AiOutlineAlignLeft, AiOutlineClose } from 'react-icons/ai';
import { Link } from 'react-router-dom';
import { RiArrowDropDownLine } from "react-icons/ri";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-100">
      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold text-green-700 flex flex-col leading-tight">
          <img src="/assets/logo.png"
          className='h-12 w-auto object-contain lg:hidden'/>
          </Link>
        </div>

        {/* DESKTOP MENU (Hidden on Mobile/Tablet) */}
        <div className="hidden lg:flex items-center">
          <ul className={`flex items-center gap-x-8 font-semibold text-gray-700` }>
            <li className={`flex items-center relative  hover:text-green-600 transition-colors cursor-pointer`}onMouseOver={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}>Home <RiArrowDropDownLine className="text-2xl"/>
            <div className={`${menuOpen?"inline-block":"hidden"} absolute top-6 bg-white w-20`}>
              <Link to ="/about"><p>About Us</p></Link>
            <Link to ="/blog"><p>Blog</p></Link>
              <Link to ="/cart"><p>Cart</p></Link>
            </div>
            </li>
            <li className='flex items-center hover:text-green-600 transition-colors cursor-pointer'>Category <RiArrowDropDownLine className="text-2xl"/></li>
            <li className='flex items-center hover:text-green-600 transition-colors cursor-pointer'>Products <RiArrowDropDownLine className="text-2xl"/></li>
            <li className='flex items-center hover:text-green-600 transition-colors cursor-pointer'>Pages <RiArrowDropDownLine className="text-2xl"/></li>
            <li className='flex items-center hover:text-green-600 transition-colors cursor-pointer'>Blog <RiArrowDropDownLine className="text-2xl"/></li>
            <li className='flex items-center hover:text-green-600 transition-colors cursor-pointer'>Elements <RiArrowDropDownLine className="text-2xl"/></li>
          </ul>
        </div>

        {/* RIGHT SIDE (Phone & Toggle) */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-gray-600 font-medium">
            <BiPhone className="text-green-600" />
            <span>+123 (456) (7890)</span>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-3xl text-gray-800" 
            onClick={() => setMenuOpen(true)}
          >
            <AiOutlineAlignLeft />
          </button>
        </div>
      </div>

      
      <div 
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 lg:hidden ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Side Drawer Content */}
      <div className={`
        fixed top-0 right-0 h-full w-75 bg-white shadow-2xl z-110 transition-transform duration-300 ease-in-out lg:hidden
        ${menuOpen ? "translate-x-0" : "translate-x-full"}
      `}>
        {/* Close Button Header */}
        <div className="flex justify-end p-6">
          <button onClick={() => setMenuOpen(false)} className="text-3xl text-gray-800 hover:text-red-500 transition-colors">
            <AiOutlineClose />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <div className="px-10 py-4">
          <ul className="flex flex-col gap-6 text-xl font-semibold text-gray-800">
            <li className="hover:text-green-600 transition-colors"><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
               <div className={`${menuOpen?"inline-block":"hidden"} absolute top-6 bg-white w-20`}>
              <Link to ="/about"><p>About Us</p></Link>
              <Link to ="/blog"><p>Blog</p></Link>
              <Link to ="/cart"><p>Cart</p></Link>
            </div>
</li>
            <li className={`hover:text-green-600 transition-colors flex justify-between items-center`}onMouseOver={()=>setMenuOpen(true)} onMouseLeave={()=>setMenuOpen(false)}>
              <Link to="/" onClick={() => setMenuOpen(false)}>Category</Link> <IoIosArrowDown className="text-lg" />
            </li>
            <li className="hover:text-green-600 transition-colors flex justify-between items-center">
                <Link to="/" onClick={() => setMenuOpen(false)}>Products</Link><IoIosArrowDown className="text-lg" />
            </li>
            <li className="hover:text-green-600 transition-colors flex justify-between items-center">
               <Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link><IoIosArrowDown className="text-lg" />
            </li>
            <li className="hover:text-green-600 transition-colors flex justify-between items-center">
               <Link to="/" onClick={() => setMenuOpen(false)}>Elements</Link> <IoIosArrowDown className="text-lg" />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;