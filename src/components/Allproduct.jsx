import React, {useState,useEffect}from "react";
import axios from "axios";

function Allproduct() {

    const [productdata, setproductData] = useState([]);

    async function getData() {
            const Response = await axios.get("https://fakestoreapi.in/api/products?page=2");
            console.log(Response.data.products);
            setproductData(Response.data.products);
    }
    useEffect(()=>{
        getData();
    },[]);

  return (
    <div>
       {
    productdata.map((items)=>{
        return(
            <div>
                <h1>All Products</h1>
                <img src={items.image} alt="" srcSet="" height={100} width={100}/>
                <p>{items.title}</p>
                <p>{items.price}</p>
            </div>
        );
    })
}
    </div>
  )
}

export default Allproduct;







