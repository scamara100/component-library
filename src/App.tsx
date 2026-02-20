import { AlertBox } from "./components/AlertBox/AlertBox"
import { ProductDisplay } from "./components/ProductDisplay/ProductDisplay"
import { UserProfileCard } from "./components/UserProfileCard/UserProfileCard"

function App(){
  const user = {
    id: "1",
    name: "Bob",
    email: "s.@exepl.com",
    role: "Software Ing"
  }

  const product = {
    id: "001",
    name: "TV",
    price: 777,
    description: "Good  quality product",
    inStock: true
  }
  return (
    <>
    <AlertBox type = {'success'} message={"It's feel good"}/>
    <UserProfileCard user={user} showEmail= {true} showRole= {true} onEdit={(id) => console.log(id)}/>
    <ProductDisplay product={product} showDescription={true} showStockStatus={true} onAddToCart={(id) => console.log(id)}/>
    </>
    
  )
}
export default App