import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { loginUser } from '../../services/UserService';
import { useNavigate } from 'react-router-dom';
import { UseUser } from '../Context/UserContext';
import { ProtectedRoutes } from '../../App';

import Login from './Login';

// mock to replace UseUser function with mock function
jest.mock('../Context/UserContext', () => ({
    ...jest.requireActual('../Context/UserContext'),
    UseUser: jest.fn(),
}));

// replaces UserService module
jest.mock('../../services/UserService', () => ({
    loginUser: jest.fn()
}));

// replaces useNavigate
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: jest.fn()
}));

afterEach(() => {
    cleanup();
    jest.restoreAllMocks();
});

describe('Login Component Testing', () => {
    // mock functions to simulate updating user state, navigating to another page
    const mockSetUser = jest.fn();
    const mockNavigate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (UseUser as jest.Mock).mockReturnValue({
            setUser: mockSetUser
        });
        (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    });

    test('should display login heading', () => {
        render(<Login />);
        const heading = screen.getByRole('heading', {name: 'Sign in to your account'});
        expect(heading).toBeInTheDocument();
    });

    test('should display email input field', () => {
        render(<Login />);
        const emailInput = screen.getByLabelText('Email address');
        expect(emailInput).toBeInTheDocument();
    });

    test('should display password input field', () => {
        render(<Login />);
        const passwordInput = screen.getByLabelText('Password');
        expect(passwordInput).toBeInTheDocument();
    });

    test('should display sign in button', () => {
        render(<Login />);
        const button = screen.getByRole('button', {name: 'Sign in'});
        expect(button).toBeInTheDocument();
    });

    test('should have correct input types', () => {
        render(<Login />);
        const emailInput = screen.getByLabelText('Email address');
        const passwordInput = screen.getByLabelText('Password');
        expect(emailInput).toHaveAttribute('type', 'email');
        expect(passwordInput).toHaveAttribute('type', 'password');
    });

    test('should have required input fields', () => {
        render(<Login />);
        expect(screen.getByLabelText('Email address')).toBeRequired();
        expect(screen.getByLabelText('Password')).toBeRequired();
    });

    test('should login successfully and navigate home', async () => {
        const mockUser = { id: 1, email: 'test@example.com' };
        (loginUser as jest.Mock).mockResolvedValue(mockUser);
        render(<Login />);

        fireEvent.change(screen.getByLabelText('Email address'), {
            target: { value: 'test@example.com' }
        });

        fireEvent.change(screen.getByLabelText('Password'), {
            target: { value: 'password123' }
        });

        fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

        await waitFor(() => {
            expect(loginUser).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123'
            });

            expect(mockSetUser).toHaveBeenCalledWith(mockUser);
            expect(mockNavigate).toHaveBeenCalledWith('/');
        });
    });

    // test if you are redirected to login if you are not logged in and attempting to access the cart
    test('should redirect to login if user is not logged in', () => {
        (UseUser as jest.Mock).mockReturnValue({
            user: null,
            setUser: jest.fn()
        });

        // creates mock environment to test the routing
        render(
            <MemoryRouter initialEntries={['/cart']}>
                <Routes>
                    <Route element={<ProtectedRoutes />}>
                        <Route path="/cart" element={<h1>Cart Page</h1>} />
                    </Route>
                    <Route path="/login" element={<h1>Login Page</h1>} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', {
            name: 'Login Page'
        })).toBeInTheDocument();

        expect(screen.queryByRole('heading', {
            name: 'Cart Page'
        })).not.toBeInTheDocument();
    });

    test('should allow logged-in user to access cart', () => {
        (UseUser as jest.Mock).mockReturnValue({
            user: { id: 1, email: 'test@example.com' },
            setUser: jest.fn()
        });

        render(
            <MemoryRouter initialEntries={['/cart']}>
                <Routes>
                    <Route element={<ProtectedRoutes />}>
                        <Route path="/cart" element={<h1>Cart Page</h1>} />
                    </Route>
                    <Route path="/login" element={<h1>Login Page</h1>} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', {
            name: 'Cart Page'
        })).toBeInTheDocument();
    });
});