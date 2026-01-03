import React, { useContext } from 'react'
import './FoodDisplay.css'
import FoodItem from '../FoodItem/FoodItem'
import { StoreContext } from '../../Context/StoreContext'

const FoodDisplay = ({ category, searchTerm = "" }) => {

  const { food_list } = useContext(StoreContext);

  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className='food-display-list'>
        {food_list.map((item, index) => {
          if (category === "All" || category === item.category) {
            if (searchTerm === "" || item.name.toLowerCase().includes(searchTerm.toLowerCase())) {
              return <FoodItem key={index} image={item.image} name={item.name} desc={item.description} price={item.price} id={item._id} />
            }
          }
        })}
      </div>
    </div>
  )
}

export default FoodDisplay
