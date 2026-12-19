import { useState } from "react";
import type { MouseEventHandler } from "react";
import type { MenuItem } from "../entities/entities";

interface FoodOrderProps {
    food: MenuItem;
    onQuantityUpdated(id: number, quantity: number): void;
    onReturnToMenu: MouseEventHandler<HTMLButtonElement> | undefined;
}

function FoodOrder(props: FoodOrderProps) {

    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState("");

    const totalPrice = quantity * props.food.price;

    const handleOrder = () => {

        props.onQuantityUpdated(props.food.id, quantity);

        setMessage(
            `¡Pedido realizado! Has pedido ${quantity} unidades de ${props.food.name}. Total: ${totalPrice}$`
        );
    };

    return (
        <div className="foodOrder">

            <h3>Realizar pedido</h3>

            <h4>{props.food.name}</h4>

            <img
                className="foodImg"
                src={`/images/${props.food.image}`}
                alt={props.food.name}
            />

            <p>{props.food.desc}</p>

            <p>Precio unitario: {props.food.price}$</p>

            <p>Stock disponible: {props.food.quantity}</p>

            <label>Cantidad:</label>

            <input
                type="number"
                min="1"
                max={props.food.quantity}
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
                    quantity > props.food.quantity
                }
            >
                Enviar Pedido
            </button>

            <button onClick={props.onReturnToMenu}>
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