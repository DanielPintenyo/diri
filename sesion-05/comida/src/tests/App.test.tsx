import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import App from '../App';

afterEach(() => {
    cleanup();
});

describe('Pruebas de la aplicación de comida rápida', () => {

    it('muestra los cuatro productos iniciales con sus nombres y stocks', () => {

        render(<App />);

        expect(screen.getByText('Hamburguesa de Pollo')).toBeInTheDocument();
        expect(screen.getByText('Hamburguesa Vegetariana')).toBeInTheDocument();
        expect(screen.getByText('Patatas fritas')).toBeInTheDocument();
        expect(screen.getByText('Helado')).toBeInTheDocument();

        expect(screen.getByText('#40')).toBeInTheDocument();
        expect(screen.getAllByText('#30')).toHaveLength(2);
        expect(screen.getByText('#50')).toBeInTheDocument();
    });

    it('muestra los cuatro productos y sus precios al pulsar Pedir Comida', async () => {

        const user = userEvent.setup();

        render(<App />);

        await user.click(
            screen.getByRole('button', { name: 'Pedir Comida' })
        );

        expect(await screen.findByText('Carta')).toBeInTheDocument();

        expect(screen.getByText('Hamburguesa de Pollo')).toBeInTheDocument();
        expect(screen.getByText('Hamburguesa Vegetariana')).toBeInTheDocument();
        expect(screen.getByText('Patatas fritas')).toBeInTheDocument();
        expect(screen.getByText('Helado')).toBeInTheDocument();

        expect(screen.getByText('24$')).toBeInTheDocument();
        expect(screen.getByText('22$')).toBeInTheDocument();
        expect(screen.getByText('3$')).toBeInTheDocument();
        expect(screen.getByText('4$')).toBeInTheDocument();
    });

    it('actualiza correctamente el precio al cambiar la cantidad del pedido', async () => {

        const user = userEvent.setup();

        render(<App />);

        await user.click(
            screen.getByRole('button', { name: 'Pedir Comida' })
        );

        await screen.findByText('Carta');

        const selectButtons = screen.getAllByRole('button', {
            name: 'Seleccionar'
        });

        await user.click(selectButtons[0]);

        const quantityInput = await screen.findByRole('spinbutton');

        await user.clear(quantityInput);
        await user.type(quantityInput, '5');

        expect(
            screen.getByText('Precio total: 120$')
        ).toBeInTheDocument();
    });

});
