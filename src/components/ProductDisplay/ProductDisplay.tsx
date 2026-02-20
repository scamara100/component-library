import type { ProductDisplayProps } from "../../types"

export function ProductDisplay(props: ProductDisplayProps){
  const {product, showDescription, showStockStatus, onAddToCart, children} = props


  return(
      <div>
          <img src={product.imageUrl}/>
          <p>{product.name}</p>
          <p>{product.price}</p>
          {showDescription? <p>{product.description}</p>: false}
          {showStockStatus == true ? <p>{product.inStock}</p>: false }
          {onAddToCart && ( <button onClick={() => onAddToCart(product.id)}> Add To Cart</button>)}
          {children}
      </div>
  )
}


  // const onStatusChange = (taskId, newStatus) => {

  // }