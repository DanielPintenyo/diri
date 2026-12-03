import { NavLink, Outlet } from "react-router";

export function HelpLayout() {

    return (
        <div>

            <h1>Ayuda</h1>

            <nav>
                <NavLink to="preguntas-frecuentes">
                    Preguntas más frecuentes
                </NavLink>

                <NavLink to="referencia">
                    Referencia
                </NavLink>
            </nav>

            <Outlet />

        </div>
    );
}