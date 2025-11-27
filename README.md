# iSUM React Admin SPA (Skeleton)

React + Vite SPA skeleton mirroring your vanilla ES6 admin:

- Login page using your User API
- App shell (header + sidebar + content)
- Role-based navigation
- Pages:
  - Dashboard
  - Customers (CRUD skeleton)
  - Map (Leaflet)

## Getting started

1. Extract.
2. In the folder, run:

   npm install
   npm run dev

3. Open the URL shown (usually http://localhost:5173).

## Plugging in your APIs

- Set base URLs in `src/core/apiClient.js`.
- Map login response in `src/api/authApi.js` (`parseLoginResponse`).
- Adjust Customers API path/fields in:
  - `src/api/customersApi.js`
  - `src/pages/CustomersPage.jsx`.

Roles from login (pipe-separated string) drive:

- nav visibility in `src/layout/AppLayout.jsx`
- route protection in `src/App.jsx`.

The Map page uses Leaflet and is centered on Johannesburg by default.
