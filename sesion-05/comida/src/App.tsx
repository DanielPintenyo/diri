import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import type { MenuItem } from './entities/entities'
import Foods from './components/Foods'

function App() {
    const [isChooseFoodPage, setIsChooseFoodPage] = useState(false);
    const [menuItems, setMenuItems] = useState<MenuItem[]>([
        {
          "id": 1,
          "name": "Hamburguesa de Pollo",
          "quantity": 40,
          "desc": "Hamburguesa de pollo frito - lechuga, tomate, queso y mayonesa",
          "price": 24,
          "image": "cb.jpg"
        },
        {
          "id": 2,
          "name": "Hamburguesa Vegetariana",
          "quantity": 30,
          "desc": "Hamburguesa vegetariana - lechuga, tomate, queso vegano y mayonesa",
          "price": 22,
          "image": "vb.jpg"
        },
        {
          "id": 3,
          "name": "Patatas fritas",
          "quantity": 50,
          "desc": "Patatas fritas - con cilantro frito y sal ",
          "price": 3,
          "image": "chips.jpg"
        },
        {
          "id": 4,
          "name": "Helado",
          "quantity": 30,
          "desc": "Helado - vainilla, menta y fresa",
          "price": 4,
          "image": "ic.jpg"
        },
      ]);
 return (
  <div className="App">
    <button className="toggleButton" onClick={() =>
      setIsChooseFoodPage
      (!isChooseFoodPage)}>
      {isChooseFoodPage ? "Disponibilidad" : "Pedir Comida"}
    </button>
    <h3 className="title">Comida Rápida Online</h3>
    {!isChooseFoodPage && (
      <>
      <h4 className="subTitle">Menús</h4>
        <ul className="ulApp">
          {menuItems.map((item) => {
            return (
            <li key={item.id} className="liApp">
              <p>{item.name}</p>
              <p>#{item.quantity}</p>
            </li>
            );
          })}
        </ul>
      </>
    )}
    {isChooseFoodPage && <Foods foodItems={menuItems}></Foods>}
  </div>
 );
};
export default App
