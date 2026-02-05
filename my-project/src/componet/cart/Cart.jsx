import React from 'react'
import { RiDeleteBin6Fill } from "react-icons/ri";
import {Link} from 'react-router-dom';



function Cart() {
const cartItems = [
    { id: 1, name: 'Organic Lemon', price: 35.00, qty: 1, total: 35.00, img: '/assets/lemon.png' },
    { id: 2, name: 'Apple Juice', price: 75.20, qty: 1, total: 75.20, img: '/assets/blog2.png' },
    { id: 3, name: 'Watermelon 5kg Pack', price: 40.00, qty: 1, total: 40.00, img: '/assets/l3.png' },
    { id: 3, name: 'Promegranate 5kg pack', price: 40.00, qty: 1, total: 40.00, img: '/assets/l2.png' },
    { id: 3, name: 'Organic Peach Fruits', price: 40.00, qty: 1, total: 40.00, img: '/assets/l4.png' },

  ];
  return (
    <div>
     <div className="bg-gray-50 min-h-screen font-sans pb-10">
      {/* Header Banner */}
      <div className="bg-red-500 text-white p-5 flex justify-between px-10 items-center">
        <h1 className="text-xl font-bold">Cart</h1>
        <p className="text-sm opacity-90">Home / Cart</p>
      </div>

      <div className="max-w-6xl mx-auto mt-10 p-4">
        
        {/*table*/}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-5 bg-gray-100 p-4 text-sm font-semibold text-gray-600">
            <div>Product</div>
            <div>Price</div>
            <div className="text-center">Quantity</div>
            <div>Total</div>
            <div className="text-center">Action</div>
          </div>

          {/* Table rows */}
          <div className="divide-y divide-gray-100">
            {cartItems.map((item) => (
              <div key={item.id} className="grid grid-cols-1 md:grid-cols-5 items-center p-4 gap-4 md:gap-0">
                
                {/* Product Column */}
                <div className="flex items-center gap-4">
                  <img src={item.img} alt={item.name} className="w-12 h-12 rounded bg-gray-50" />
                  <span className="text-sm font-medium text-gray-800">{item.name}</span>
                </div>

                {/* Price Column */}
                <div className="text-sm text-gray-600">
                  <span className="md:hidden font-bold mr-2">Price:</span>
                  ${item.price.toFixed(2)}
                </div>

                {/* Quantity Col */}
                <div className="flex justify-start md:justify-center">
                  <div className="flex items-center border rounded-md">
                    <button className="px-3 py-1 text-gray-400 hover:text-red-500">-</button>
                    <span className="w-8 text-center text-sm">1</span>
                    <button className="px-3 py-1 text-gray-400 hover:text-red-500">+</button>
                  </div>
                </div>

                {/* Total Col */}
                <div className="text-sm font-bold text-gray-800">
                  <span className="md:hidden font-bold mr-2">Total:</span>
                  ${item.total.toFixed(2)}
                </div>

                {/* Action Col */}
                <div className="text-left md:text-center">
                  <button className="p-2 hover:text-red-500 transition">
                    <RiDeleteBin6Fill/>
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
        
        {/* Checkout Button Section */}
        <div className="flex justify-between items-center mt-6">
          <button className="text-gray-500 text-sm hover:text-red-500">Continue Shopping</button>
         <Link to ="/checkout"> <button className="bg-red-500 text-white px-10 py-2.5 rounded shadow-sm font-bold text-sm">
            Check Out
          </button></Link>
        </div>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Popular Products</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((id) => (
            <div key={id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm group hover:shadow-md transition">
              <div className="bg-gray-50 rounded-lg p-6 mb-4 relative overflow-hidden">
                <img src="/assets/lemon2.png" alt="Product" className="mx-auto" />
              </div>
              <p className="text-xs text-gray-400 text-center uppercase tracking-widest">Snacks</p>
              <h3 className="text-sm font-bold text-center text-gray-800 mt-1 mb-2 px-2">
                Sweet snakes crunchy nut mix pack 200gm
              </h3>
              <div className="flex justify-center items-center gap-2">
                <span className="text-red-500 font-bold">$120.25</span>
                <span className="text-gray-300 text-xs line-through">$130.00</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
    </div>
  )
}

export default Cart