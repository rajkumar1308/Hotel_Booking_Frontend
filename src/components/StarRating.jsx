
import React from 'react'
import { assets } from '../assets/assets'

const StarRating = ({ rating = 4 }) => {
  return (
    <div className='flex items-center'>
       {Array(5).fill(0).map((_, index) => (
        <img 
          key={index} 
          src={rating > index ? assets.starIconFilled : assets.starIconOutlined} 
          alt="star" 
          className='w-3.5 h-3.5' 
        />
     ))}
    </div>
  )
}

export default StarRating
