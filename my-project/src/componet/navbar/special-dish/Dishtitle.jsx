import React from 'react'
import Food from './Food'
import { GrFavorite } from 'react-icons/gr';
import { IoIosArrowForward } from 'react-icons/io';
import { IoIosArrowBack } from 'react-icons/io'

function Dishtitle() {
  return (
    <div>
        <div className=''>
        <p className="ml-10 text-xs font-semibold tracking-widest text-red-500 uppercase ">
         SPECIAL DISHES</p><br/>
         <div className='flex justify-between items-center ml-10'>
         <h2 className="text-3xl font-bold text-gray-900">
            Standard Dishes<br/> From Our Menu
         </h2>
         <div className='flex gap-5'>
            <div className='h-10 w-10 bg-gray-300 rounded-full p-3'><IoIosArrowBack/></div>
            <div className='h-10 w-10 bg-red-600 rounded-full text-white p-3'><IoIosArrowForward /></div>
            
         </div>
           </div><br/>
          
        </div>
         <div className='flex gap-10 justify-center'>
         <Food discount={<GrFavorite/>} img={"/assets/salat.png"} name={"Fattoush salad"} dishes={"Description of the item"} />
         <Food discount={<GrFavorite/>} img={"/assets/vegetables.png"} name={"Vegetable salad"} dishes={"Description of the item"}/>
         <Food discount={<GrFavorite/>} img={"/assets/eggsalat.png"} name={"Egg vegi salad"} dishes={"Description of the item"}/>

         </div>
    </div>
  )
}

export default Dishtitle