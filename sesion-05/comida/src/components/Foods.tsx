import type { MenuItem } from "../entities/entities";

interface FoodsProps {
    foodItems: MenuItem[];
    onSelectFood: (food: MenuItem) => void;
}

function Foods(props: FoodsProps) {
    return (
        <>
            <h4 className="foodTitle">Carta</h4>

            <ul className="ulFoods">
                {props.foodItems.map((item) => (
                    <li key={item.id} className="liFoods">
                        <img
                            className="foodImg"
                            src={`/images/${item.image}`}
                            alt={item.name}
                        />

                        <div className="foodItem">
                            <p>{item.name}</p>
                            <p className="foodDesc">{item.desc}</p>
                            <p className="foodPrice">{item.price}$</p>
                            <p>Stock: {item.quantity}</p>

                            <button
                                disabled={item.quantity <= 0}
                                onClick={() => props.onSelectFood(item)}
                            >
                                Seleccionar
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default Foods;