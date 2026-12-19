import { useState, lazy, Suspense } from "react";

import "./App.css";

import FoodOrder from "./components/FoodOrder";
import { useFoodContext } from "./context/FoodContext";

// Carga diferida de Foods
const Foods = lazy(() => import("./components/Foods"));

function App() {

    const [isChooseFoodPage, setIsChooseFoodPage] = useState(false);

    const {
        menuItems,
        selectedFood,
        returnToMenu
    } = useFoodContext();

    return (
        <div className="App">

            <button
                className="toggleButton"
                onClick={() => {
                    setIsChooseFoodPage(!isChooseFoodPage);
                    returnToMenu();
                }}
            >
                {isChooseFoodPage ? "Disponibilidad" : "Pedir Comida"}
            </button>

            <h3 className="title">
                Comida Rápida Online
            </h3>

            {!isChooseFoodPage && (
                <>
                    <h4 className="subTitle">Menús</h4>

                    <ul className="ulApp">
                        {menuItems.map((item) => (
                            <li key={item.id} className="liApp">
                                <p>{item.name}</p>
                                <p>#{item.quantity}</p>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {isChooseFoodPage && (

                selectedFood ? (

                    <FoodOrder />

                ) : (

                    <Suspense fallback={<p>Cargando carta...</p>}>

                        <Foods />

                    </Suspense>

                )

            )}

        </div>
    );
}

export default App;
