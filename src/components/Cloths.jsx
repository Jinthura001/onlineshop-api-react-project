import React, {useState,useEffect} from 'react'
import axios from 'axios';

function Cloths() {

    const [dressdata, setDressData]= useState ([]);
    async function getData() {
        const Recive = await axios.get("https://api.escuelajs.co/api/v1/products");
        console.log(Recive.data);
        setDressData(Recive.data);
}
useEffect(()=>{
    getData();
},[]);

return (
    <div className='item_detail'>
       {
    dressdata.map((cloth)=>{
        return(
            <div className='product'>
                <div className='product_detail'>
                    <p>{cloth.price}</p>
                    <img src={cloth.images} alt="" srcSet="" height={100} width={100}/>
                </div>
            </div>
        );
    })
}
    </div>
  )
}



export default Cloths;