export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUrl?: string;
    inStock: boolean;
  }
   
  export interface ProductDisplayProps {
    product: Product;
    showDescription?: boolean;
    showStockStatus?: boolean;
    onAddToCart?: (productId: string) => void;
    children?: React.ReactNode;
  }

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