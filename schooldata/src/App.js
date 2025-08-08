import axios from 'axios'
import React, { useEffect, useState } from 'react'

function App() {
  const[products,setProducts]=useState([])
  const fetchProducts=async()=>{
    try{
      const response=await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data)
    }
    catch(error){
      console.error('error fetching',error)
    }
  };
  useEffect(()=>{
    fetchProducts();
  },[])

  const fildata=products.filter(product=>product.price>50&&product.price>300);
  return (
    <div>
      <h1>product list</h1>
      <ul>
        {fildata.map(product=>(<li key={product.id}><h2>{product.title}<p>price.${product.price}</p></h2></li>))}
      </ul>
      
    </div>
  )
}

export default App