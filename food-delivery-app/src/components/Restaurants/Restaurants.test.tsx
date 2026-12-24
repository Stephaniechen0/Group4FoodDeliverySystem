import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Restaurants from './Restaurants';
import { getAllRestaurants } from '../../services/RestaurantService';
import { Restaurant } from '../../types';

jest.mock('../../services/RestaurantService');

const mockGetAllRestaurants = getAllRestaurants as jest.MockedFunction<
  typeof getAllRestaurants
>;

// Deliberately not ordered by name or rating, so that sorting is observable.
const restaurants: Restaurant[] = [
  { id: 1, name: 'Burger House', cuisine: 'American', rating: 3.5 },
  { id: 2, name: 'Pizza Palace', cuisine: 'Italian', rating: 5 },
  { id: 3, name: 'Spice Garden', cuisine: 'Indian', rating: 4 },
  { id: 4, name: 'Italian Corner', cuisine: 'Italian', rating: 2.5 },
  { id: 5, name: 'Smash Burgers', cuisine: 'American', rating: 4.5 },
];

const defaultOrder = restaurants.map((r) => r.name);

// Renders the page and waits for the fetched restaurants to appear.
async function renderRestaurants() {
  render(
    <MemoryRouter>
      <Restaurants />
    </MemoryRouter>,
  );
  await screen.findByRole('list');
}

const visibleNames = () =>
  screen
    .queryAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);

const searchBox = () => screen.getByRole('searchbox', { name: 'Search' });
const cuisineSelect = () => screen.getByRole('combobox', { name: /cuisine/i });
const sortSelect = () =>
  screen.getByRole('combobox', { name: /sort by rating/i });

beforeEach(() => {
  // Create React App resets mocks between tests, so set this up each time.
  // Each test gets its own copy of the data.
  mockGetAllRestaurants.mockResolvedValue([...restaurants]);
});

describe('Restaurants list', () => {
  test('shows every fetched restaurant in the order received', async () => {
    await renderRestaurants();

    expect(
      screen.getByRole('heading', { name: 'Browse Restaurants' }),
    ).toBeInTheDocument();
    expect(visibleNames()).toEqual(defaultOrder);
    expect(mockGetAllRestaurants).toHaveBeenCalledTimes(1);
  });

  test('shows the details and menu link for a restaurant', async () => {
    await renderRestaurants();
    const card = within(screen.getAllByRole('listitem')[0]);

    expect(card.getByText('American')).toBeInTheDocument();
    expect(
      card.getByRole('img', { name: 'Rated 3.5 out of 5 stars' }),
    ).toBeInTheDocument();
    expect(card.getByRole('link', { name: 'View Menu' })).toHaveAttribute(
      'href',
      '/restaurants/1/menu',
    );
  });
});

describe('Search', () => {
  test('matches part of a name', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'burger');

    expect(visibleNames()).toEqual(['Burger House', 'Smash Burgers']);
  });

  test('ignores case and surrounding spaces', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), '  sPiCe  ');

    expect(visibleNames()).toEqual(['Spice Garden']);
  });

  test('matches names only, not cuisines', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'indian');

    expect(visibleNames()).toEqual([]);
  });

  test('shows a message when nothing matches', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'sushi');

    expect(
      screen.getByText('No restaurants match your filters.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  test('shows every restaurant again once cleared', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'sushi');
    userEvent.clear(searchBox());

    expect(visibleNames()).toEqual(defaultOrder);
    expect(
      screen.queryByText('No restaurants match your filters.'),
    ).not.toBeInTheDocument();
  });

  test('does not clear the search when Enter is pressed', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'spice{enter}');

    expect(searchBox()).toHaveValue('spice');
    expect(visibleNames()).toEqual(['Spice Garden']);
  });
});

describe('Cuisine filter', () => {
  test('lists each cuisine once, alphabetically', async () => {
    await renderRestaurants();

    const options = within(cuisineSelect())
      .getAllByRole('option')
      .map((option) => option.textContent);

    expect(options).toEqual([
      'All cuisines',
      'American',
      'Indian',
      'Italian',
    ]);
  });

  test('shows only the selected cuisine', async () => {
    await renderRestaurants();

    userEvent.selectOptions(cuisineSelect(), 'Italian');

    expect(visibleNames()).toEqual(['Pizza Palace', 'Italian Corner']);
  });

  test('shows every restaurant when set back to all cuisines', async () => {
    await renderRestaurants();

    userEvent.selectOptions(cuisineSelect(), 'Indian');
    userEvent.selectOptions(cuisineSelect(), 'all');

    expect(visibleNames()).toEqual(defaultOrder);
  });
});

describe('Sort by rating', () => {
  test('sorts highest first', async () => {
    await renderRestaurants();

    userEvent.selectOptions(sortSelect(), 'Highest first');

    expect(visibleNames()).toEqual([
      'Pizza Palace',
      'Smash Burgers',
      'Spice Garden',
      'Burger House',
      'Italian Corner',
    ]);
  });

  test('sorts lowest first', async () => {
    await renderRestaurants();

    userEvent.selectOptions(sortSelect(), 'Lowest first');

    expect(visibleNames()).toEqual([
      'Italian Corner',
      'Burger House',
      'Spice Garden',
      'Smash Burgers',
      'Pizza Palace',
    ]);
  });

  test('restores the original order when set back to default', async () => {
    await renderRestaurants();

    userEvent.selectOptions(sortSelect(), 'Highest first');
    userEvent.selectOptions(sortSelect(), 'Default');

    expect(visibleNames()).toEqual(defaultOrder);
  });
});

describe('Combined controls', () => {
  test('applies search, cuisine filter and sort together', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'burger');
    userEvent.selectOptions(cuisineSelect(), 'American');
    userEvent.selectOptions(sortSelect(), 'Highest first');

    expect(visibleNames()).toEqual(['Smash Burgers', 'Burger House']);
  });

  test('shows a message when search and cuisine exclude each other', async () => {
    await renderRestaurants();

    userEvent.type(searchBox(), 'spice');
    userEvent.selectOptions(cuisineSelect(), 'Italian');

    expect(
      screen.getByText('No restaurants match your filters.'),
    ).toBeInTheDocument();
  });
});
