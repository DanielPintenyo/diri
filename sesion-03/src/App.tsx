import {
    Routes,
    Route,
    Navigate
} from "react-router";

import { AppLayout } from "./views/layout/AppLayout";
import { ItemsPage } from "./views/items/ItemsPage";
import { HelpLayout } from "./views/help/HelpLayout";
import { FaqPage } from "./views/help/FaqPage";
import { ReferencePage } from "./views/help/ReferencePage";
import { NotFoundPage } from "./views/NotFoundPage";

function App() {

    return (
        <Routes>

            <Route element={<AppLayout />}>

                <Route
                    path="/"
                    element={<Navigate to="/items" />}
                />

                <Route
                    path="/items"
                    element={<ItemsPage />}
                />

                <Route
                    path="/items/:itemId"
                    element={<ItemsPage />}
                />

                <Route path="/ayuda" element={<HelpLayout />}>

                    <Route
                        index
                        element={<Navigate to="preguntas-frecuentes" />}
                    />

                    <Route
                        path="preguntas-frecuentes"
                        element={<FaqPage />}
                    />

                    <Route
                        path="referencia"
                        element={<ReferencePage />}
                    />

                </Route>

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Route>

        </Routes>
    );
}

export default App;