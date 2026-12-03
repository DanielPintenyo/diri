import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { items } from "../models/itemsModel";
import type { Item } from "../models/Item";

export function useItemsViewModel() {

    const { itemId } = useParams();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [notFound, setNotFound] = useState(false);
    const [filter, setFilter] = useState("");

    const allItems = Object.values(items);

    const selectedItem = itemId
        ? allItems.find(item => item.id === Number(itemId)) ?? null
        : null;

    const visibleItems = itemId
        ? allItems.filter(item => item.id === Number(itemId))
        : allItems;

    const filteredItems = visibleItems.filter(item =>
        item.nombre.toLowerCase().includes(filter.toLowerCase())
    );

    function selectItem(item: Item) {
        setNotFound(false);
        navigate(`/items/${item.id}`);
    }

    function searchItem() {

        const term = search.trim().toLowerCase();

        if (!term) {
            setNotFound(true);
            return;
        }

        const found = allItems.find(item =>
            item.id.toString() === term ||
            item.nombre.toLowerCase().includes(term)
        );

        if (found) {
            setNotFound(false);
            navigate(`/items/${found.id}`);
        } else {
            setNotFound(true);
        }
    }

    return {
        allItems,
        visibleItems,
        filteredItems,
        selectedItem,
        search,
        setSearch,
        filter,
        setFilter,
        notFound,
        searchItem,
        selectItem,
        setNotFound
    };
}
