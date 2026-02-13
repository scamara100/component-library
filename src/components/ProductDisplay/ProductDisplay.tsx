import type { ProductDisplayProps } from "../../types"

export function ProductDisplay(props: ProductDisplayProps){
  const product = props.product
  const showDescription = props.showDescription
  const showStockStatus = props.showStockStatus


  return(
      <div>
          <img src={product.imageUrl}/>
          <p>{product.name}</p>
          <p>{product.price}</p>
          {showDescription? <p>{product.description}</p>: false}
          {showStockStatus == true ? <p>{product.inStock}</p>: false }
      </div>
  )
}


  // const onStatusChange = (taskId, newStatus) => {

  // }