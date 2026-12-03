import { useItemsViewModel } from "../../viewmodels/useItemsViewModel";

export function ItemsPage() {

    const vm = useItemsViewModel();

    return (
        <div>

            <h1>Lista de artículos</h1>

            <input
                value={vm.search}
                onChange={(e) => vm.setSearch(e.target.value)}
                placeholder="Buscar artículo..."
            />

            <button onClick={vm.searchItem}>
                Buscar
            </button>

            <input
                type="text"
                placeholder="Filtrar por nombre..."
                value={vm.filter}
                onChange={(e) => vm.setFilter(e.target.value)}
            />

            <table border={1}>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Acción</th>
                    </tr>
                </thead>

                <tbody>
                    {vm.filteredItems.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.nombre}</td>
                            <td>{item.precio} €</td>
                            <td>
                                <button
                                    onClick={() => vm.selectItem(item)}
                                >
                                    Seleccionar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

            {vm.selectedItem && (
                <div>
                    <h2>Artículo seleccionado</h2>

                    <p>ID: {vm.selectedItem.id}</p>
                    <p>Nombre: {vm.selectedItem.nombre}</p>
                    <p>Precio: {vm.selectedItem.precio} €</p>
                    <p>Categoría: {vm.selectedItem.categoria}</p>
                    <p>Stock: {vm.selectedItem.stock}</p>
                </div>
            )}

            {vm.notFound && (
                <div className="modal-overlay">
                    <div
                        className="modal-content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                    >
                        <h2 id="modal-title">
                            Artículo no encontrado
                        </h2>

                        <p>No existe ese artículo.</p>

                        <button
                            onClick={() => vm.setNotFound(false)}
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}
