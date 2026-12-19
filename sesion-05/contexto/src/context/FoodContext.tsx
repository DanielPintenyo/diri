import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { MenuItem } from "../entities/entities";

interface FoodContextProps {
    menuItems: MenuItem[];
    selectedFood: MenuItem | null;
    selectFood: (food: MenuItem) => void;
    updateQuantity: (id: number, quantity: number) => void;
    returnToMenu: () => void;
}

const FoodContext = createContext<FoodContextProps | undefined>(undefined);

const initialMenuItems: MenuItem[] = [
    {
        id: 1,
        name: "Hamburguesa de Pollo",
        quantity: 40,
        desc: "Hamburguesa de pollo frito - lechuga, tomate, queso y mayonesa",
        price: 24,
        image: "cb.jpg"
    },
    {
        id: 2,
        name: "Hamburguesa Vegetariana",
        quantity: 30,
        desc: "Hamburguesa vegetariana - lechuga, tomate, queso vegano y mayonesa",
        price: 22,
        image: "vb.jpg"
    },
    {
        id: 3,
        name: "Patatas fritas",
        quantity: 50,
        desc: "Patatas fritas - con cilantro frito y sal",
        price: 3,
        image: "chips.jpg"
    },
    {
        id: 4,
        name: "Helado",
        quantity: 30,
        desc: "Helado - vainilla, menta y fresa",
        price: 4,
        image: "ic.jpg"
    }
];

interface FoodProviderProps {
    children: ReactNode;
}

export function FoodProvider({ children }: FoodProviderProps) {

    const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
    const [selectedFood, setSelectedFood] = useState<MenuItem | null>(null);

    const selectFood = (food: MenuItem) => {
        setSelectedFood(food);
    };

    const updateQuantity = (id: number, quantity: number) => {

        setMenuItems((previousItems) =>
            previousItems.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity - quantity
                    }
                    : item
            )
        );

        setSelectedFood((previousFood) =>
            previousFood && previousFood.id === id
                ? {
                    ...previousFood,
                    quantity: previousFood.quantity - quantity
                }
                : previousFood
        );
    };

    const returnToMenu = () => {
        setSelectedFood(null);
    };

    return (
        <FoodContext.Provider
            value={{
                menuItems,
                selectedFood,
                selectFood,
                updateQuantity,
                returnToMenu
            }}
        >
            {children}
        </FoodContext.Provider>
    );
}

export function useFoodContext() {
    const context = useContext(FoodContext);

    if (!context) {
        throw new Error(
            "useFoodContext debe utilizarse dentro de FoodProvider"
        );
    }

    return context;
}
