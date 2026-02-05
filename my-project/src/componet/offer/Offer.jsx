import React from 'react'
 
const items = [
{
    image:"/assets/deal2.png",
    title:"Best Price & offer",
    description:""
},
{
    image:"/assets/free.png",
    title:"Free Delivery",
    description:"Orders $50 or more"
},
{
    image:"/assets/deal.png",
    title:"Great Daily Deals",
    description:"Orders $50 or more"
},
{
    image:"/assets/mega.png",
    title:"Wide Assortment",
    description:"Orders $50 or more"
},
{
    image:"/assets/easyreturn.png",
    title:"Easy Returns",
    description:"Orders $50 or more"
},
];
function Offer() {
  return (
    <div className='p-5 flex justify-between items-center gap-2'>
        {items.map((item, i) => (
        <div  key={i} className='h-20 w-80 rounded-md bg-gray-200 flex space-x-6 left-4 right-4 px-4 py-4.5  shadow-xl border border-gray-50 '>
         <img src={item.image} className="size-10" />
              <div >
                <h1 className="font-bold">{item.title}</h1>
                <p className="text-gray-400 text-sm">
                  {item.description}
                </p>
              </div>
        </div>
        ))}
    </div>
    
  )
}
<br/>
export default Offer