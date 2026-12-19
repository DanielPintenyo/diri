import { useState } from "react";
import { useFoodContext } from "../context/FoodContext";

function FoodOrder() {

    const {
        selectedFood,
        updateQuantity,
        returnToMenu
    } = useFoodContext();

    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState("");

    if (!selectedFood) {
        return null;
    }

    const totalPrice = quantity * selectedFood.price;

    const handleOrder = () => {

        updateQuantity(selectedFood.id, quantity);

        setMessage(
            `¡Pedido realizado! Has pedido ${quantity} unidades de ${selectedFood.name}. Total: ${totalPrice}$`
        );
    };

    return (
        <div className="foodOrder">

            <h3>Realizar pedido</h3>

            <h4>{selectedFood.name}</h4>

            <img
                className="foodImg"
                src={`/images/${selectedFood.image}`}
                alt={selectedFood.name}
            />

            <p>{selectedFood.desc}</p>

            <p>Precio unitario: {selectedFood.price}$</p>

            <p>Stock disponible: {selectedFood.quantity}</p>

            <label>Cantidad:</label>

            <input
                type="number"
                min="1"
                max={selectedFood.quantity}
                value={quantity}
                onChange={(e) => {
                    setQuantity(Number(e.target.value));
                    setMessage("");
                }}
            />

            <h3>Precio total: {totalPrice}$</h3>

            <button
                onClick={handleOrder}
                disabled={
                    quantity < 1 ||
                    quantity > selectedFood.quantity
                }
            >
                Enviar Pedido
            </button>

            <button onClick={returnToMenu}>
                Volver al menú
            </button>

            {message && (
                <p className="confirmation">
                    {message}
                </p>
            )}

        </div>
    );
}

export default FoodOrder;
