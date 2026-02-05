import React from 'react'
import Deals from './Deals'
import { IoIosArrowForward } from 'react-icons/io';
import {Link} from 'react-router-dom'


function DayDeals() {
  return (
    <div>
        <div className='flex justify-between items-center'>
            <h1 className='font-semibold'>Deals Of The Day</h1>
           <Link to="/shop"> <p className='flex font-sans text-sm items-center'>All Deals <IoIosArrowForward className='mt-1'/></p></Link>
        </div>
        <br/>
       <div className='flex justify-between items-center'>
        <Deals img={"/assets/green.png"} title={"Seeds of Change Organic Quinoa, Brown and Red Rice"} rating={""} brand={"NestFood"} price={"100"} oldPrice={"200"}/>
        <Deals img={"/assets/lemon.png"} title={"Perdue Simply Smart Organics Free"} rating={""} brand={"Old El Paso"} price={"80"} oldPrice={"200"}/>
        <Deals img={"/assets/peas.png"} title={"Signature Wood-Fired Mushroom and Caramelized"} rating={""} brand={"Progresso"} price={"300"} oldPrice={"400"}/>
        <Deals img={"/assets/rasperry.png"} title={"Simply Lemonade with Raspberry Juice"} rating={""} brand={"Yoplait"} price={"400"} oldPrice={"900"}/>
        </div>
        
        <br/><br/><br/><br/>
    </div>
  )
}

export default DayDeals