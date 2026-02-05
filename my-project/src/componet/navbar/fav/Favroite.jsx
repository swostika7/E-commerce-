import React from 'react'
import Items from './Items'

function Favorite() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-12">
      
      {/* Section Header */}
      <div className="text-center mb-10">
        <p className="text-xs font-semibold tracking-widest text-red-500 uppercase">
          Customer Favourite
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
          Popular Categories
        </h2>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <Items img="/assets/burger.png" name="Burger" dishes="(86 dishes)" />
        <Items img="/assets/sandwich.png" name="Sandwich" dishes="(86 dishes)" />
        <Items img="/assets/desert.png" name="Desert" dishes="(86 dishes)" />
        <Items img="/assets/juice.png" name="Juice" dishes="(86 dishes)" />
        <Items img="/assets/plate.png" name="Plate" dishes="(86 dishes)" />
      </div>

    </section>
  )
}

export default Favorite
