import { useState, memo } from "react";
import type { FC } from "react";

interface ItemListProps {
    items: string[];
}

const ItemList: FC<ItemListProps> = memo(({ items }) => {

    console.log("Renderizando ItemList");

    return (
        <div>
            {items.map((item, index) => (
                <div key={index}>{item}</div>
            ))}
        </div>
    );
});

const App: FC = () => {

    const [count, setCount] = useState<number>(0);

    const [items] = useState<string[]>(
        Array.from({ length: 1000 }, (_, i) => `Item ${i}`)
    );

    console.log("Renderizando App");

    return (
        <div>
            <h1>Optimización React</h1>

            <h2>Contador: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Incrementar
            </button>

            <h3>Lista de elementos</h3>

            <ItemList items={items} />
        </div>
    );
};

export default App;
