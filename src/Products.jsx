import React from 'react'
import ProductRating from './ProductRating'


const Products = () => {
    const productList=[{name:"shirt",imageUrl:'https://picsum.photos/200/300',rating:3},{name:"pant",imageUrl:'https://picsum.photos/200/300',rating:4},{name:'T-shirt',imageUrl:'https://picsum.photos/200/300',rating:5}]
  return (
    <div  style={styles.box}>
        {
            
            productList.map((product,index)=>{
                return(
                    <ul  key={index}>
                        <img src={product.imageUrl} alt="" />
                        <li>{product.name}</li>
                        <ProductRating rating={product.rating} />
                    </ul>
                )
            })
        }

    </div>
  )
}

export default Products

const styles={
    box:{
        display:'flex'
    }
}