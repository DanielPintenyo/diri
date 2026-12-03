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
    },
    4: {
        id: 4,
        nombre: "Teclado gaming",
        precio: 60,
        categoria: "Periféricos",
        stock: 10
    },
    5: {
        id: 5,
        nombre: "Ratón inalambrico",
        precio: 35,
        categoria: "Periféricos",
        stock: 20
    },
    6: {
        id: 6,
        nombre: "Monitor Samsung",
        precio: 250,
        categoria: "Pantallas",
        stock: 5
    }
};