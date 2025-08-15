import React, {useState,useEffect} from 'react'
import axios from 'axios';

function Woman() {

    const [itemdata, setItemData]= useState ([]);
    async function getData() {
        const Reference = await axios.get("https://fakestoreapi.com/products");
        console.log(Reference.data);
        setItemData(Reference.data);
}
useEffect(()=>{
    getData();
},[]);

return (
    <div>
       {
    itemdata.map((product)=>{
        return(
            <div>
                <img src={product.image} alt="" srcSet="" height={100} width={100}/>
                <p>{product.title}</p>
                
                
            </div>
            
        );
    })
}
    </div>
  )
}



export default Woman;