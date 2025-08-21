import React, { useEffect, useState } from 'react'
import './Home.css'
import ProductCard from '../components/ProductCard'
import { useNavigate } from 'react-router'


export default function Home() {
const navigate =useNavigate()
const [products,setProducts]= useState([])
const [loading,setLoading]= useState(true)
const [error,setError]=useState(null)




useEffect(()=>{


fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())            
            .then((data)=>{
              setProducts(data)
              setLoading(false)
            })
            .catch((err)=>{
              setError("Failed to load")
              setLoading(false)

            })
},[])

if(loading) return <p>Loading...</p>
if(error) return <p>{error}</p>

  return (
    <div className='home_container'>
          <div className='product_list'>
            {
              products.map((product)=>{
                return <ProductCard key={product.id} product={product}/>
              })
            }
cxvbn
          </div>
      </div>
  )
}
