import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { FoodProvider } from './context/FoodContext.tsx'

import './index.css'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <FoodProvider>
            <App />
        </FoodProvider>
    </StrictMode>,
)
