import React from 'react'
import { BiPhone } from 'react-icons/bi'
import { BiMailSend } from 'react-icons/bi'
import { GrLocation } from 'react-icons/gr'
import { FiSend } from 'react-icons/fi'
import { RiFacebookLine } from 'react-icons/ri'
import { SiTwitter } from 'react-icons/si'
import { FiGlobe } from 'react-icons/fi'
import { FaInstagram } from 'react-icons/fa'



function Footer() {
  return (
    <div className='flex justify-between items-center gap-2 p-5 bg-gray-100'>
        {/* section one  */}
     <div className='flex flex-col gap-2 text-sm font-sans text-[#777777]'>
        <img src='/assets/logo.png' 
        alt="logo"
        className='h-20 w-50'
        />
        <p>FoodTrove is the biggest market of grocery products.<br/> Get your daily needs from our store.</p>
        <p className='flex gap-2'><GrLocation className='mt-1 text-red-500'/>51 Green St.Huntington ohaio beach ontario, NY<br/>
        11746 KY 4783, USA.</p>
        <p className='flex gap-2'><BiMailSend className='mt-1 text-red-500'/>example@email.com</p>
        <p className='flex gap-2'><BiPhone className='mt-1 text-red-500'/>+91 123 4567890</p>
      </div>
         
         {/* section two  */}
     <div className='flex flex-col gap-2'>
         <h1 className='font-semibold'>Company</h1>
        <div className='text-[#777777] flex flex-col gap-2'>
           <p>About Us</p> 
           <p>Delivery Information</p> 
           <p>Privacy Policy</p> 
           <p>Terms & Conditions</p> 
           <p>contact Us</p> 
           <p>Support Center</p> 

     </div>
     </div>
     
     {/* section third  */}

    <div className='flex flex-col gap-2'>
         <h1 className='font-semibold'>Category</h1>
        <div className='text-[#777777] flex flex-col gap-2'>
           <p>Dairy & Bakery</p> 
           <p>Fruits & Vegetable</p> 
           <p>Snack & Spice</p> 
           <p>Juice & Drinks</p> 
           <p>Chicken & Meat</p> 
           <p>Fast Food</p> 

     </div>
     </div>

     {/* section four  */}
     <div className='flex flex-col gap-6'>
      <h1 className='font-semibold'>Subscribe Our Newsletter</h1>
      {/* search bar  */}
      <div className=" h-10 w-100 flex border-2 border-emerald-200 rounded-full overflow-hidden bg-white">
                {/*  Text Input */}
                <input
                  type="text"
                  placeholder="Your email address"
                  className="grow px-4 py-3 outline-none text-gray-600 placeholder-gray-400"
                />
                {/* send button  */}
                <div className="hidden md:flex items-center border-l border-emerald-100 px-4">
                <FiSend />
               </div>
              </div>

      <div className='flex gap-3 items-center rounded-sm'>
        <div className='bg-white h-5 w-5 border border-gray-300'><RiFacebookLine/></div>
        <div className='bg-white h-5 w-5 border border-gray-300'><SiTwitter/></div>
        <div className='bg-white h-5 w-5 border border-gray-300'><FiGlobe/></div>
        <div className='bg-white h-5 w-5 border border-gray-300'><FaInstagram /></div>
      </div>

      {/* Footer images */}
    <div className='flex justify-between items-center gap-4'>
      <img src="/assets/foot1.png" alt="foot1" className='h-16 w-16 '/>
      <img src="/assets/foot2.png" alt="foot2" className='h-16 w-16 '/>
      <img src="/assets/foot3.png" alt="foot3" className='h-16 w-16 '/>
      <img src="/assets/foot4.png" alt="foot4" className='h-16 w-16 '/>
      <img src="/assets/foot5.png" alt="foot5" className='h-16 w-16 '/>

    </div>
     </div>

    </div>
  )
}

export default Footer