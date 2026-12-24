# Food Delivery Service

A responsive food delivery web application built with React and TypeScript. Users can browse restaurants, explore menu items, and interact with a food ordering interface.

## Features

### Restaurant Browsing
- Browse available restaurants.
- Retrieve restaurant data from the backend.
- Dynamically display restaurant information.

### Menu & Dishes
- View restaurant menu items.
- Navigate between restaurant and menu pages.
- View individual dish details.

### Shopping Cart
- Add dishes to the shopping cart.
- Manage cart items and quantities.
- Share cart state across components using React Context API.

### Navigation & User Interface
- Client-side navigation using React Router.
- Reusable and modular React components.
- Responsive user interface.
- Form validation and conditional rendering.

### Testing
- Unit testing with Jest.
- Component testing using React Testing Library.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI |
| TypeScript | Static typing |
| JavaScript / JSX | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive styling and UI components |
| React Router 6 | Client-side navigation |
| Axios | HTTP requests |
| React Context API | Shared application state |
| JSON Server | Mock REST API |
| Jest | Testing framework |
| React Testing Library | Component testing |

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

Navigate into the project directory:

```bash
cd food-delivery-app
```

### 2. Install Dependencies

Install the required project dependencies:

```bash
npm install
```

### 3. Start the Backend Server

The application uses JSON Server as a mock REST API, with `db.json` serving as the data source.

Run:

```bash
npm run server
```

The backend will run at:

```text
http://localhost:3001
```

Example API endpoint:

```text
http://localhost:3001/restaurants
```

### 4. Start the Frontend

Open a second terminal in the project directory.

Run:

```bash
npm start
```

The React development server will run at:

```text
http://localhost:3000
```

### 5. Access the Application

Open your browser and navigate to:

```text
http://localhost:3000
```

**Important:** Both the frontend and backend servers must be running simultaneously for the application to retrieve backend data.

## API Configuration

The application uses Axios to communicate with the JSON Server backend.

Base URL:

```typescript
const API_URL = 'http://localhost:3001';
```

## Running Tests

Run the test suite using:

```bash
npm test
```

The project uses Jest and React Testing Library to test React components and application behavior.

## Project Notes

- JSON Server uses `db.json` as its mock database.
- The backend runs on port 3001.
- The React frontend runs on port 3000 by default.
- Axios handles HTTP requests between the frontend and backend.
- React Router manages client-side navigation.
- React Context API manages shared application state.
