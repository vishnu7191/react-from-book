import { Rating } from '@mui/material'
import React, { useState } from 'react'

function ProductRating({rating}) {
    const [newRating,setNewRating]=useState(rating)


    const handleNewRating=(event,newvalue)=>{
        console.log('Event :',event);
        console.log("NewValue :",newvalue);
        setNewRating(newvalue)


        
        

    }

  return (
    <div>
        <Rating value={newRating} onChange={handleNewRating} ></Rating>
    </div>
  )
}

export default ProductRating


