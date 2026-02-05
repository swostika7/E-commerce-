
import React, { useEffect, useState } from 'react'
import AllProduct from './AllProduct';


export default function XYZ() {

    const [album, setAlbum] = useState([]);

    useEffect(() => {

        const result = async function () {
            try {
                const response = await fetch("https://dummyjson.com/products?skip=1&limit=9")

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
            <div className='grid grid-cols-3'>
                {album.map((item,key) => (

                    <AllProduct key={key} title={item.title} price={item.price} img={item.thumbnail}  rating={item.rating} description={item.description}/>
                ))}
            </div>
        </div>
    )
}
