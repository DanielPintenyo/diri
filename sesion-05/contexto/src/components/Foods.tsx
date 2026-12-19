import { useFoodContext } from "../context/FoodContext";

function Foods() {

    const { menuItems, selectFood } = useFoodContext();

    return (
        <>
            <h4 className="foodTitle">Carta</h4>

            <ul className="ulFoods">
                {menuItems.map((item) => (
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
                                onClick={() => selectFood(item)}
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
