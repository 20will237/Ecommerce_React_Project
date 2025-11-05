import React from 'react'
import "./New_collection.css"
import new_collections from "../Assets/new_collections"
import Item from '../Item/Item'

export default function New_collection() {
  return (
    <div className='new-collections'>
      <h1>POPULAR IN WOMEN
      </h1>
      <hr />
      <div className="collections">
        {new_collections.map((item, index) =>{
            return <Item key={index} id = {item.id} name={item.name} img={item.image} old_price={item.old_price} new_price={item.old_price}/>
        })}
      </div>
    </div>
  )
}
