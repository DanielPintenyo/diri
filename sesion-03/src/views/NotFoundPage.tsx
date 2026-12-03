import { Link } from "react-router";

export function NotFoundPage() {

    return (
        <div>

            <h1>Error 404</h1>

            <h2>Página no encontrada</h2>

            <p>La página que buscas no existe.</p>

            <Link to="/items">
                Volver a artículos
            </Link>

        </div>
    );
}