import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import DishDetails from './DishDetails';

// create mock dish
const mockDish = {
    id: '1',
    restaurantId: '1',
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 12.99,
    isVeg: true,
    description: 'Classic cheese and tomato pizza'
};

// create mock restaurant
const mockRestaurant = {
    id: '1',
    name: 'Pizza Palace'
};

beforeEach(() => {
    jest.spyOn(global, 'fetch')
        .mockResolvedValueOnce({
            ok: true,
            json: async () => mockDish
        } as Response)
        .mockResolvedValueOnce({
            ok: true,
            json: async () => mockRestaurant
        } as Response);
});

afterEach(() => {
    jest.restoreAllMocks();
});


describe('Dish Details Component Testing', () => {
    test('should display dish name', async () => {
        render(
            <MemoryRouter initialEntries={['/dishes/1']}>
                <Routes>
                    <Route path="/dishes/:id" element={<DishDetails />} />
                </Routes>
            </MemoryRouter>
        );
        
        const dishName = await screen.findByRole('heading', {
            name: 'Margherita Pizza'
        });
        expect(dishName).toBeInTheDocument();
    });  

    test('should display dish category', async () => {
        render(
            <MemoryRouter initialEntries={['/dishes/1']}>
                <Routes>
                    <Route path="/dishes/:id" element={<DishDetails />} />
                </Routes>
            </MemoryRouter>
        );

        const dishCategory = await screen.findByText('Pizza');
        expect(dishCategory).toBeInTheDocument();
    }); 

    test('should display dish price', async () => {
        render(
            <MemoryRouter initialEntries={['/dishes/1']}>
                <Routes>
                    <Route path="/dishes/:id" element={<DishDetails />} />
                </Routes>
            </MemoryRouter>
        );

        const dishPrice = await screen.findByText('$12.99');
        expect(dishPrice).toBeInTheDocument();
    }); 

    test('should display dish type', async () => {
        render(
            <MemoryRouter initialEntries={['/dishes/1']}>
                <Routes>
                    <Route path="/dishes/:id" element={<DishDetails />} />
                </Routes>
            </MemoryRouter>
        );

        const dishVeg = await screen.findByText('Veg');
        expect(dishVeg).toBeInTheDocument();
    }); 

    test('should display added to cart message', async() => {
        (global.fetch as jest.Mock)
            .mockResolvedValueOnce({
                ok: true,
                json: async () => [] // empty cart
            })
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({})
            });

        render(
            <MemoryRouter initialEntries={['/dishes/1']}>
                <Routes>
                    <Route path="/dishes/:id" element={<DishDetails />} />
                </Routes>
            </MemoryRouter>
        );

        const addButton = await screen.findByRole('button', {
            name: 'Add to Cart'
        });
        fireEvent.click(addButton);
        const success = await screen.findByText('Added to cart!');
        expect(success).toBeInTheDocument();
    });
});