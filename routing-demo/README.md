# 🧭 Vite Client-Side Routing Demo

A fully responsive single page application (SPA) showcasing clean client-side routing structures in **React** using **React Router DOM** (v7) and styled with **Tailwind CSS**.

## ✨ Routing Highlights

1. **Declarative Layout Wrappers**: Layout-based architecture routing via `<Layout />` (including sticky navigation headers, site footers, and content `<Outlet />`).
2. **Interactive NavLink Highlighting**: Real-time styling shifts on Navbar selections matching the browser path state.
3. **Dynamic Route Parameters**: Resolves parameterized paths like `/users/:id` matching browser states dynamically via the `useParams()` hook.
4. **Nested Routing Trees**: Layout rendering nested lists within a central dashboard layout (Dashboard overview, Profile, Settings) and handles routing redirects.
5. **Programmatic Navigation**: Uses `useNavigate()` to invoke client-side navigation actions via action buttons (like jump-to-dashboard or browser history back commands).
6. **Catch-All 404 Pages**: Handles invalid URLs by redirecting to a clean warning panel.

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed.

### Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Dev Server**:
   ```bash
   npm run dev
   ```

3. **Production Build**:
   ```bash
   npm run build
   ```

## 📂 Project Hierarchy

```
src/
 ├── components/
 │      Navbar.jsx
 │      Footer.jsx
 │      Layout.jsx
 ├── pages/
 │      Home.jsx
 │      About.jsx
 │      Services.jsx
 │      Contact.jsx
 │      Dashboard.jsx
 │      DashboardHome.jsx
 │      Profile.jsx
 │      Settings.jsx
 │      UserDetails.jsx
 │      NotFound.jsx
 ├── App.jsx
 ├── main.jsx
```
