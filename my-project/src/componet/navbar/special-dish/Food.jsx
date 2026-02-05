import React from 'react'

function Food({discount,img,name,dishes}) {
  return (
    <div>
         <div>
       
       <div className="w-76 bg-white rounded-xl shadow-md p-6 flex flex-col items-center relative group cursor-pointer ">
       <div className="absolute top-0 right-0 bg-[#ea1004] text-white text-sm py-2 px-6 rounded-bl-4xl rounded-tr-xl h-10 w-10">
      {discount}
      </div>
      <div className="w-30 h-32 rounded-full flex items-center justify-center mb-4">
        <img src={img} alt="dishes" 
        className='"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
        />
      </div>
      <h3 className="font-semibold text-gray-900">{name}</h3>
      <p className="text-sm text-gray-500">{dishes}</p>
    </div>
    </div>
    <br/>
    </div>
  )
}

export default Food