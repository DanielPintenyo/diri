import { useState } from "react";
import { items } from "../models/itemsModel";
import type { Item } from "../models/Item";
import { useParams } from "react-router";

export function useItemsViewModel() {

    const { itemId } = useParams();

    const [selectedItem, setSelectedItem] =
        useState<Item | null>(null);

    const [search, setSearch] = useState("");

    const [notFound, setNotFound] =
        useState(false);

    const allItems = Object.values(items);

    const visibleItems = itemId
        ? allItems.filter(
            item => item.id === Number(itemId)
        )
        : allItems;

    function selectItem(item: Item) {
        setSelectedItem(item);
    }

    function searchItem() {

        const found = allItems.find(
            item =>
                item.id.toString() === search ||
                item.nombre.toLowerCase().includes(
                    search.toLowerCase()
                )
        );

        if (found) {
            setSelectedItem(found);
            setNotFound(false);
        } else {
            setNotFound(true);
        }
    }

    return {
        allItems,
        visibleItems,
        selectedItem,
        search,
        setSearch,
        notFound,
        selectItem,
        searchItem,
        setNotFound
    };
}