

import React, { useEffect, useState } from 'react'
import FruitCard from './FruitCard';


export default function XYZ() {

    const [album, setAlbum] = useState([]);

    useEffect(() => {

        const result = async function () {
            try {
                const response = await fetch("https://dummyjson.com/products?skip=1&limit=4")

                const result = await response.json();
                const result2 = result.products;

                setAlbum(result2)
                console.log(result2)


            } catch (error) {
                console.error(error)
            }
        }
        result();

    }, [])


    return (
        <div>
            <div className='grid grid-cols-4'>
                {album.map((item,key) => (

                    <FruitCard key={key} name={item.title} price={item.price} img={item.thumbnail} weight={item.weight} category={item.category} description={item.description}/>
                ))}
            </div>
        </div>
    )
}