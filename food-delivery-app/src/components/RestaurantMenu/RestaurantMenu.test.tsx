import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import RestaurantMenu from './RestaurantMenu';

const restaurant = {
  id: '1',
  name: 'Test Kitchen',
  cuisine: 'Fusion',
  description: 'A bit of everything.',
};

// Covers every category, with a mix of veg and non-veg at different prices.
const dishes = [
  { id: 1, restaurantId: 1, name: 'Spring Rolls', category: 'Starter', price: 6, isVeg: true },
  { id: 2, restaurantId: 1, name: 'Chicken Wings', category: 'Starter', price: 9, isVeg: false },
  { id: 3, restaurantId: 1, name: 'Veggie Curry', category: 'Main', price: 12, isVeg: true },
  { id: 4, restaurantId: 1, name: 'Steak', category: 'Main', price: 20, isVeg: false },
  { id: 5, restaurantId: 1, name: 'Brownie', category: 'Dessert', price: 7, isVeg: true },
  { id: 6, restaurantId: 1, name: 'French Fries', category: 'Side', price: 5, isVeg: true },
  { id: 7, restaurantId: 1, name: 'Milkshake', category: 'Drink', price: 3.5, isVeg: true },
];

const allNames = dishes.map((d) => d.name);
const noResults = 'No dishes match the selected filters.';
const loadError = 'Unable to load restaurant information.';

const originalFetch = global.fetch;
let mockFetch: jest.Mock;

const jsonResponse = (body: unknown, ok = true) => ({
  ok,
  json: async () => body,
});

// Serves the restaurant and dishes endpoints from the given data.
function serveMenu(menu = dishes) {
  mockFetch.mockImplementation(async (url: string) =>
    jsonResponse(url.includes('/dishes') ? menu : restaurant),
  );
}

// The component reads the restaurant id from the route, so render it in one.
function renderAtRoute() {
  render(
    <MemoryRouter initialEntries={['/restaurants/1/menu']}>
      <Routes>
        <Route path="/restaurants/:id/menu" element={<RestaurantMenu />} />
      </Routes>
    </MemoryRouter>,
  );
}

// Renders the page and waits for the fetched menu to appear.
async function renderMenu() {
  renderAtRoute();
  await screen.findByRole('heading', { name: restaurant.name });
}

const visibleNames = () =>
  screen
    .queryAllByRole('listitem')
    .map((item) => within(item).getByRole('strong').textContent);

const categorySelect = () =>
  screen.getByRole('combobox', { name: /category/i });
const priceSlider = () => screen.getByRole('slider', { name: /max price/i });
const vegCheckbox = () => screen.getByRole('checkbox', { name: 'Veg only' });

// userEvent cannot drag a range input, so fire the change event directly.
const setMaxPrice = (price: number) =>
  fireEvent.change(priceSlider(), { target: { value: String(price) } });

beforeEach(() => {
  // Create React App resets mocks between tests, so set this up each time.
  mockFetch = jest.fn();
  global.fetch = mockFetch;
  serveMenu();
});

afterAll(() => {
  global.fetch = originalFetch;
});

describe('Loading the menu', () => {
  test('shows a loading message until the data arrives', async () => {
    renderAtRoute();

    expect(screen.getByRole('status')).toHaveTextContent('Loading dishes...');
    expect(
      await screen.findByRole('heading', { name: restaurant.name }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  test('requests the restaurant and dishes for the id in the URL', async () => {
    await renderMenu();

    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3001/restaurants/1',
    );
    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3001/dishes?restaurantId=1',
    );
  });

  test('shows the restaurant description and every dish', async () => {
    await renderMenu();

    expect(screen.getByText(restaurant.description)).toBeInTheDocument();
    expect(visibleNames()).toEqual(allNames);
  });

  test('shows the details and link for a dish', async () => {
    await renderMenu();
    const [springRolls, chickenWings] = screen.getAllByRole('listitem');

    expect(
      within(springRolls).getByText('Starter · $6 · Veg'),
    ).toBeInTheDocument();
    expect(
      within(chickenWings).getByText('Starter · $9 · Non-Veg'),
    ).toBeInTheDocument();
    expect(
      within(springRolls).getByRole('link', { name: 'View Details' }),
    ).toHaveAttribute('href', '/dishes/1');
  });
});

describe('Load failures', () => {
  let consoleError: jest.SpyInstance;

  beforeEach(() => {
    // The component logs failures; keep the test output clean.
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  test.each(['/restaurants/', '/dishes'])(
    'shows an error when the %s request is not ok',
    async (failingPath) => {
      mockFetch.mockImplementation(async (url: string) =>
        jsonResponse(
          url.includes('/dishes') ? dishes : restaurant,
          !url.includes(failingPath),
        ),
      );

      renderAtRoute();

      expect(await screen.findByRole('alert')).toHaveTextContent(loadError);
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    },
  );

  test('shows an error when the server cannot be reached', async () => {
    mockFetch.mockRejectedValue(new Error('Network error'));

    renderAtRoute();

    expect(await screen.findByRole('alert')).toHaveTextContent(loadError);
    expect(consoleError).toHaveBeenCalledWith(
      'Error fetching restaurant data:',
      expect.any(Error),
    );
  });
});

describe('Category filter', () => {
  test('starts on All and offers each category', async () => {
    await renderMenu();

    const options = within(categorySelect())
      .getAllByRole('option')
      .map((option) => option.textContent);

    expect(categorySelect()).toHaveValue('All');
    expect(options).toEqual([
      'All',
      'Main',
      'Starter',
      'Dessert',
      'Side',
      'Drink',
    ]);
  });

  test.each([
    ['Main', ['Veggie Curry', 'Steak']],
    ['Starter', ['Spring Rolls', 'Chicken Wings']],
    ['Dessert', ['Brownie']],
    ['Side', ['French Fries']],
    ['Drink', ['Milkshake']],
  ])('shows only %s dishes', async (category, expected) => {
    await renderMenu();

    userEvent.selectOptions(categorySelect(), category);

    expect(visibleNames()).toEqual(expected);
  });

  test('shows every dish again when set back to All', async () => {
    await renderMenu();

    userEvent.selectOptions(categorySelect(), 'Dessert');
    userEvent.selectOptions(categorySelect(), 'All');

    expect(visibleNames()).toEqual(allNames);
  });

  test('shows a message when the category has no dishes', async () => {
    serveMenu(dishes.filter((d) => d.category !== 'Drink'));
    await renderMenu();

    userEvent.selectOptions(categorySelect(), 'Drink');

    expect(screen.getByText(noResults)).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });
});

describe('Max price filter', () => {
  test('starts at $20 and includes a dish costing exactly that', async () => {
    await renderMenu();

    expect(priceSlider()).toHaveValue('20');
    expect(screen.getByText('Max Price: $20')).toBeInTheDocument();
    expect(visibleNames()).toContain('Steak');
  });

  test('updates the label and hides dishes above the price', async () => {
    await renderMenu();

    setMaxPrice(7);

    expect(screen.getByText('Max Price: $7')).toBeInTheDocument();
    // Brownie costs exactly $7, so it stays.
    expect(visibleNames()).toEqual([
      'Spring Rolls',
      'Brownie',
      'French Fries',
      'Milkshake',
    ]);
  });

  test('shows a message when every dish costs too much', async () => {
    await renderMenu();

    setMaxPrice(0);

    expect(screen.getByText(noResults)).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  test('shows dishes again when the price is raised', async () => {
    await renderMenu();

    setMaxPrice(0);
    setMaxPrice(20);

    expect(visibleNames()).toEqual(allNames);
    expect(screen.queryByText(noResults)).not.toBeInTheDocument();
  });
});

describe('Veg only filter', () => {
  test('is off at first and hides non-veg dishes when checked', async () => {
    await renderMenu();
    expect(vegCheckbox()).not.toBeChecked();

    userEvent.click(vegCheckbox());

    expect(vegCheckbox()).toBeChecked();
    expect(visibleNames()).toEqual([
      'Spring Rolls',
      'Veggie Curry',
      'Brownie',
      'French Fries',
      'Milkshake',
    ]);
  });

  test('shows non-veg dishes again when unchecked', async () => {
    await renderMenu();

    userEvent.click(vegCheckbox());
    userEvent.click(vegCheckbox());

    expect(visibleNames()).toEqual(allNames);
  });
});

describe('Combined filters', () => {
  test('applies category, price and veg only together', async () => {
    await renderMenu();

    userEvent.selectOptions(categorySelect(), 'Starter');
    userEvent.click(vegCheckbox());
    setMaxPrice(6);

    expect(visibleNames()).toEqual(['Spring Rolls']);
  });

  test('shows a message when the filters exclude each other', async () => {
    await renderMenu();

    userEvent.selectOptions(categorySelect(), 'Main');
    userEvent.click(vegCheckbox());
    setMaxPrice(11);

    expect(screen.getByText(noResults)).toBeInTheDocument();
  });

  test('keeps the other filters when one is removed', async () => {
    await renderMenu();

    userEvent.selectOptions(categorySelect(), 'Main');
    userEvent.click(vegCheckbox());
    userEvent.selectOptions(categorySelect(), 'All');

    expect(visibleNames()).toEqual([
      'Spring Rolls',
      'Veggie Curry',
      'Brownie',
      'French Fries',
      'Milkshake',
    ]);
  });
});
