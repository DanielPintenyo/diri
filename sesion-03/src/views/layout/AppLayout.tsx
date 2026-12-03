import {
    NavLink,
    Outlet,
    useLocation
} from "react-router";

export function AppLayout() {

    const location = useLocation();

    const activePage =
        location.pathname.startsWith("/ayuda")
            ? "Ayuda"
            : location.pathname.startsWith("/items")
            ? "Artículos"
            : "Página";

    return (
        <div>

            <nav>
                <NavLink to="/items">
                    Artículos
                </NavLink>

                <NavLink to="/ayuda">
                    Ayuda
                </NavLink>

                <span>
                    Página activa: {activePage}
                </span>
            </nav>

            <hr />

            <Outlet />

        </div>
    );
}