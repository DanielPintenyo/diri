import type { Item } from "./Item";

export const items: Record<number, Item> = {
    1: {
        id: 1,
        nombre: "Teclado",
        precio: 50,
        categoria: "Periféricos",
        stock: 10
    },
    2: {
        id: 2,
        nombre: "Ratón",
        precio: 25,
        categoria: "Periféricos",
        stock: 20
    },
    3: {
        id: 3,
        nombre: "Monitor",
        precio: 200,
        categoria: "Pantallas",
        stock: 5
    }
};