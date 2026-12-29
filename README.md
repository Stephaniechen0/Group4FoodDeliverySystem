# Group 4 Food Delivery System

A food delivery application with a React and TypeScript frontend and a Spring Boot REST API. The frontend and backend are separate projects in this folder and communicate through HTTP requests.

## Project structure

| Folder | Application |
|---|---|
| `food-delivery-app` | React frontend |
| `food-delivery-server` | Spring Boot backend |

## Prerequisites

- Node.js and npm
- Java 17
- The included Maven wrapper (`mvnw.cmd`)

## Run locally

Start the backend first in a PowerShell terminal:

```powershell
.\mvnw.cmd spring-boot:run
```

Run this command from the `food-delivery-server` folder. Wait until Spring reports that Tomcat started on port `8080`. Leave this terminal running.

In a second PowerShell terminal, start the frontend:

```powershell
npm install
npm start
```

Run these commands from the `food-delivery-app` folder. Open [http://localhost:3000](http://localhost:3000). The Create React App development proxy forwards the frontend's `/api` requests to Spring at `http://localhost:8080`. Keep both servers running. The old JSON Server is no longer used.

### Demo sign-in accounts

- `sc@example.com` / `password`
- `jb@example.com` / `password`

## Backend API and Swagger

The backend API base URL is `http://localhost:8080`. Swagger UI is available at [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html); the generated OpenAPI document is at [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs).

Use **Try it out** in Swagger to send requests. Use `POST` to create a record, `PUT` to replace an existing record, and `PATCH` where supported to update selected fields. For example, `POST /api/restaurant` accepts:

```json
{
  "name": "Sample Cafe",
  "cuisine": "Cafe",
  "rating": 4.2
}
```

Then call `GET /api/restaurant` to see the restaurant.

| Feature | Endpoints |
|---|---|
| Restaurants | `GET/POST /api/restaurant`; `GET/PUT/DELETE /api/restaurant/{id}` |
| Dishes | `GET /api/dishes`; `GET /api/dishes?restaurantId=1`; `GET/PUT/PATCH/DELETE /api/dishes/{id}`; `POST /api/dishes` |
| Users | `GET/POST /api/user`; `GET/PUT/DELETE /api/user/{id}`; `POST /api/user/login` |
| Cart | `GET/POST /api/cart`; `GET/PUT/PATCH/DELETE /api/cart/{id}` |

The backend starts with sample restaurants, dishes, and demo users. Cart and other changes are held in memory and reset when Spring restarts.

## Frontend API configuration

The frontend uses the relative `/api` base path in development and the proxy in `food-delivery-app/package.json`. For a separately hosted frontend, set `REACT_APP_API_URL` to the backend API base URL, including `/api`, at build time (for example, `https://api.example.com/api`).

## Tests and build

Run the frontend tests and production build from `food-delivery-app`:

```powershell
npm test -- --watchAll=false
npm run build
```

Run these commands from the `food-delivery-app` folder. Run backend tests from `food-delivery-server`:

```powershell
.\mvnw.cmd test
```

