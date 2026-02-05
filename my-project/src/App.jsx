import { useState } from 'react'
import './App.css'
import Navbar from './componet/navbar/Navbar'
import Search from './componet/navbar/search-bar/Search'
import Hero from './componet/navbar/hero/Hero'
import Favroite from './componet/navbar/fav/Favroite'
import DailyBestSells from './componet/navbar/daily-sell/DailyBestSells'
import Dishtitle from './componet/navbar/special-dish/Dishtitle'
import DayDeals from './componet/deals/DayDeals'
import Description from './componet/description/Description'
import Banner from './componet/banner/Banner'
import Offer from './componet/offer/Offer'
import Footer from './componet/footer/footer'





function App() {


  return (
   <>
  <Navbar/>
  <Search/>
  <Hero/>
  <div className='p-5'>
  <Favroite/>
  <DailyBestSells/>
  <Dishtitle/>
  <DayDeals/>
  <Description/>
  <Banner/>
  <Offer/>
  <Footer/>
  </div>
   </>
  )
}

export default App
