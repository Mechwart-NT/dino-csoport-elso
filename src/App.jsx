import Gyumi from "./Gyumi"

function App() {
const prices = [
  { name: "Alma", price: 500, discount: 5, icon: "🍎" },
  { name: "Körte", price: 500, discount: 5, icon: "🍐" },
  { name: "Banán", price: 500, discount: 5, icon: "🍌" },
  { name: "Ananász", price: 800, discount: 5, icon: "🍍" },
  { name: "Eper", price: 1200, discount: 10, icon: "🍓" },
  { name: "Cseresznye", price: 1500, discount: 8, icon: "🍒" },
  { name: "Szőlő", price: 900, discount: 6, icon: "🍇" },
  { name: "Narancs", price: 600, discount: 7, icon: "🍊" },
  { name: "Citrom", price: 400, discount: 4, icon: "🍋" },
  { name: "Kiwi", price: 700, discount: 5, icon: "🥝" },
  { name: "Mangó", price: 1300, discount: 9, icon: "🥭" },
  { name: "Görögdinnye", price: 2000, discount: 12, icon: "🍉" },
  { name: "Őszibarack", price: 850, discount: 6, icon: "🍑" },
  { name: "Szilva", price: 650, discount: 5, icon: "🫐" }
];

  return (
    <>
      <h1>Hello</h1>
      {/* { prices.map(product => 
      <Gyumi 
      name={product.name} 
      price={product.price} 
      icon={product.icon} />) } */}
      <div className="wrapper">
      { prices.map(product => <Gyumi {...product} />) }
      </div>
    </>
  )
}

export default App
