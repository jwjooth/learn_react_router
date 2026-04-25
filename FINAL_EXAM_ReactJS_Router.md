# 🎓 FINAL EXAM — ReactJS Router
### Examiner: Prof. AI | Module: ReactJS Router (Eko Kurniawan Khannedy)
### Type: **Open Book / Open Internet** _(AI usage is STRICTLY PROHIBITED)_

---

## 📋 Exam Rules & Grading

| Rule | Detail |
|------|--------|
| **Duration** | 180 minutes (3 hours) |
| **Type** | Open Book, Open Internet — documentation allowed, AI tools **FORBIDDEN** |
| **Stack** | React 19 + Vite + `react-router` (latest) |
| **Minimum Pass Score** | **75 / 100** |
| **Remedial Threshold** | Below 75 → Remedial. Repeat module before advancing |
| **Next Module** | ReactJS Redux |

**Each question has a point value. Total = 100 points.**

> ⚠️ **Professor's Note:** This is a Single Page Application exam. You are building ONE project — one `index.html`, one `main.jsx`, one `BrowserRouter`. All questions wire into the same app. No Vite multi-entry. No `vite.config.js` multi-page tricks. Build it like a real SPA. Code must run. No pseudocode.

---

## 🔧 Initial Setup (Mandatory — Do This First)

```bash
npm create vite@latest final-exam-router -- --template react
cd final-exam-router
npm install
npm install react-router
npm run dev
```

Your `src/main.jsx` must wrap everything in `<BrowserRouter>` before any question starts:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
```

All routing logic lives in `src/App.jsx` inside `<Routes>`. Each question adds routes/components to this single app.

---

---

## Question 1 — SPA vs MPA Concept + BrowserRouter Setup
**[ 5 points ]**

### Task
Before writing any routing code, answer the following inside a JSX comment block at the top of `src/App.jsx`:

```jsx
/*
  ANSWER Q1:
  1. What is the key difference between MPA and SPA in terms of page loading?
  2. Why does React NOT reload the entire page when using BrowserRouter + Link?
  3. What problem does react-router solve that plain React cannot handle alone?
*/
```

Then set up `src/App.jsx` to be the routing shell:
- Import `Routes` and `Route` from `react-router`
- Create a simple `<Home />` component inline (just an `<h1>Home Page</h1>`) for now
- Map route `path="/"` to `<Home />`
- The app must render without errors

### Requirements
- All 3 concept answers must be written in your own words inside the comment block — no copy-paste from the slides
- `<BrowserRouter>` must be in `main.jsx`, NOT in `App.jsx`
- `<Routes>` must be in `App.jsx`

### Grading Criteria
- ✅ 3 concept answers present and written in own words (not slide text)
- ✅ `BrowserRouter` correctly placed in `main.jsx`
- ✅ `Routes` + `Route` in `App.jsx`
- ✅ App runs on `/` without errors

---

## Question 2 — Basic Routing: Multiple Pages
**[ 6 points ]**

### Task
Create the following page components as separate files:

- `src/pages/Home.jsx` — renders `<h1>Home</h1>` and `<p>Welcome to the home page!</p>`
- `src/pages/About.jsx` — renders `<h1>About</h1>` and `<p>Welcome to the about page!</p>`
- `src/pages/Contact.jsx` — renders `<h1>Contact</h1>` and `<p>Get in touch with us.</p>`

Register all three in `App.jsx` using `<Routes>` and `<Route>`:

| URL Path | Component |
|----------|-----------|
| `/` | `<Home />` |
| `/about` | `<About />` |
| `/contact` | `<Contact />` |

### Requirements
- Each component must be in its own file under `src/pages/`
- All three routes must be registered in `App.jsx`
- Navigating manually to `/about` and `/contact` in the browser must render the correct page

### Grading Criteria
- ✅ All 3 files exist under `src/pages/`
- ✅ All 3 routes registered in `App.jsx`
- ✅ Correct page renders for each URL manually
- ✅ No errors in console

---

## Question 3 — Nested Routes
**[ 8 points ]**

### Task
Build a nested route structure for a "Dashboard" section. Create the following files:

- `src/pages/dashboard/Dashboard.jsx` — index content: `<h2>Dashboard Home</h2><p>Select a section from the menu.</p>`
- `src/pages/dashboard/DashboardUsers.jsx` — `<h2>Users</h2><p>User management page.</p>`
- `src/pages/dashboard/DashboardReports.jsx` — `<h2>Reports</h2><p>Analytics and reports page.</p>`
- `src/pages/dashboard/DashboardSettings.jsx` — `<h2>Settings</h2><p>Application settings.</p>`

Register them in `App.jsx` using **nested `<Route>`** syntax:

```
/dashboard           → Dashboard (index)
/dashboard/users     → DashboardUsers
/dashboard/reports   → DashboardReports
/dashboard/settings  → DashboardSettings
```

### Requirements
- Use **nested Route** structure — the `/dashboard` parent Route must contain children
- The `/dashboard` index route must use the `index` attribute (not `path="/"`)
- All 4 routes must be fully functional

### Grading Criteria
- ✅ Nested `<Route>` structure in `App.jsx` (not flat routes)
- ✅ `index` attribute used for Dashboard home
- ✅ All 4 paths render the correct component
- ✅ No duplicate path prefixes written manually in child routes

---

## Question 4 — Outlet: Shared Layout Component
**[ 8 points ]**

### Task
Create `src/layouts/DashboardLayout.jsx`. This layout must:

1. Render a visible **header** section with the text `"Dashboard Panel"` in an `<h1>`
2. Render a **navigation area** with plain `<a>` tags (for now) pointing to `/dashboard`, `/dashboard/users`, `/dashboard/reports`, `/dashboard/settings`
3. Render `<Outlet />` from `react-router` where child route content should appear
4. Render a **footer** section with `<p>© 2025 MyApp</p>`

Then wire `DashboardLayout` as the `element` of the `/dashboard` parent route in `App.jsx`. The child routes from Question 3 must still render inside the `<Outlet />`.

### Requirements
- `<Outlet />` must be imported from `react-router` and placed between header and footer
- The layout must persist (header + footer always visible) when navigating between child routes
- Visiting `/dashboard/users` must show the layout header, the Users content, and the footer — all at once

### Grading Criteria
- ✅ `DashboardLayout.jsx` exists and uses `<Outlet />`
- ✅ Header, outlet area, and footer all render correctly
- ✅ Layout is wired as `element` on the `/dashboard` parent route
- ✅ Child routes render inside the outlet without replacing the layout

---

## Question 5 — Route Params: Dynamic URL Segments
**[ 8 points ]**

### Task
Create `src/pages/dashboard/UserDetail.jsx`.

This component must:
1. Use `useParams()` from `react-router` to extract a `userId` parameter
2. Display: `<h2>User Detail</h2>` and `<p>Viewing profile for User ID: {userId}</p>`
3. If `userId` is not present (undefined), display `<p>No user selected.</p>` instead

Register a new route inside the `/dashboard` nested block:

```
/dashboard/users/:userId  →  UserDetail
```

### Requirements
- `useParams()` must be imported from `react-router`
- The param name in the route (`path="users/:userId"`) must match what `useParams()` destructures
- Test by manually visiting `/dashboard/users/42`, `/dashboard/users/abc`, `/dashboard/users/99`
- All three must show the correct `userId` value on screen

### Grading Criteria
- ✅ Route uses `:userId` dynamic segment
- ✅ `useParams()` used to read the value
- ✅ Correct value displayed for any userId
- ✅ Graceful fallback when userId is absent

---

## Question 6 — Multiple Route Params
**[ 6 points ]**

### Task
Create `src/pages/dashboard/ReportDetail.jsx`.

This component must:
1. Use `useParams()` to extract **two parameters**: `year` and `month`
2. Display: `<h2>Report: {year} / {month}</h2>`
3. Add a validation: if `year` is not a 4-digit number or `month` is not between 1–12, display `<p style={{color:"red"}}>Invalid report period.</p>` below the heading

Register the route:

```
/dashboard/reports/:year/:month  →  ReportDetail
```

### Requirements
- Both params must come from a single `useParams()` call
- Validation logic must run client-side, not in the route definition
- Test with: `/dashboard/reports/2025/3` (valid), `/dashboard/reports/99/15` (invalid), `/dashboard/reports/2024/12` (valid)

### Grading Criteria
- ✅ Two dynamic params extracted from single `useParams()` call
- ✅ Both values display correctly for valid input
- ✅ Red error message shows for invalid year or month
- ✅ Route registered correctly in nested structure

---

## Question 7 — Star Segment: Wildcard Routes
**[ 7 points ]**

### Task

**Part A — File Browser:**
Create `src/pages/Files.jsx`. Register route `path="/files/*"`.
This component must:
- Use `useParams()` to read the `*` segment: `const { "*": filePath } = useParams()`
- Display: `<h2>File Browser</h2>` and `<p>Current path: /files/{filePath}</p>`
- Test with `/files/documents/2025/report.pdf` — it must show the full nested path

**Part B — Not Found Page:**
Create `src/pages/NotFound.jsx`. Register route `path="/*"` as the **last route** in `<Routes>`.
This component must:
- Use `useParams()` to read the `*` segment
- Display: `<h1>404 — Page Not Found</h1>` and `<p>No route matched: /{params["*"]}</p>`

### Requirements
- `/files/*` route must be registered **before** `/*` in `<Routes>`
- `/*` must be the absolute last route — it is the catch-all
- Visiting any unknown URL like `/xyz/abc` must render `NotFound`
- Visiting `/files/img/photo.png` must render `Files` (not `NotFound`)

### Grading Criteria
- ✅ `/files/*` correctly captures multi-segment paths
- ✅ Star segment value displayed correctly
- ✅ `/*` is last in `<Routes>` and catches unknown paths
- ✅ No routing conflicts between the two star routes

---

## Question 8 — Link Component: SPA Navigation
**[ 7 points ]**

### Task
Update `src/layouts/DashboardLayout.jsx` to replace all `<a>` tags with `<Link>` components from `react-router`.

Then create a global `src/layouts/MainLayout.jsx` that:
1. Renders a top navigation bar with `<Link>` components to: `/` (Home), `/about`, `/contact`, `/dashboard`
2. Uses `<Outlet />` to render the current page below the nav bar
3. Wraps the entire app — update `App.jsx` to use `MainLayout` as the root-level layout

### Requirements
- ALL navigations throughout the app must use `<Link to="...">` — zero `<a href="...">` remaining
- The browser must **NOT** do a full page reload when clicking any Link (verify via browser Network tab — only the first load should show a full HTML request)
- `MainLayout` must be the outer wrapper via a parent `<Route element={<MainLayout/>}>` in `App.jsx`

### Grading Criteria
- ✅ All `<a>` tags replaced with `<Link>`
- ✅ No full page reload on navigation (verifiable in DevTools Network tab)
- ✅ `MainLayout` wraps entire app via root-level Route
- ✅ `DashboardLayout` still renders inside `MainLayout` as a nested layout

---

## Question 9 — NavLink: Active State Styling
**[ 7 points ]**

### Task
Replace all `<Link>` components in **both** `MainLayout.jsx` and `DashboardLayout.jsx` with `<NavLink>` components.

Create `src/layouts/layout.css` and import it in `MainLayout.jsx`. Add:

```css
a.active {
  font-weight: bold;
  color: #0070f3;
  border-bottom: 2px solid #0070f3;
  text-decoration: none;
}

nav a {
  margin-right: 16px;
  color: #333;
  text-decoration: none;
}
```

### Requirements
- The currently active nav link must visually differ from inactive ones (bold, blue, underlined)
- Clicking between `/`, `/about`, `/contact` must update the active style in real-time
- **The `/` Home link must NOT be "active" when visiting `/about`** — use `end` prop on the Home NavLink: `<NavLink to="/" end>`
- The same active style must work inside `DashboardLayout` for the sub-navigation

### Grading Criteria
- ✅ `NavLink` used in both layouts
- ✅ `a.active` CSS applies to the current route's link
- ✅ `end` prop on Home link prevents false-positive active state
- ✅ Active state updates immediately on navigation without page reload

---

## Question 10 — useNavigate: Programmatic Navigation
**[ 8 points ]**

### Task
Update `src/pages/Home.jsx` to add **three navigation buttons** using `useNavigate()`:

1. **"Go to Dashboard"** button — navigates to `{ pathname: "/dashboard" }`
2. **"Go to About"** button — navigates to `/about` as a string
3. **"Go Back"** button — navigates `-1` (browser history back)

Then create `src/pages/LoginPage.jsx`:
- Renders a fake login form with a username input and a "Login" button
- On "Login" click, if the username field is **not empty**, navigate to `/dashboard` programmatically
- If the username is **empty**, show an inline error message `"Username is required"` — do NOT navigate

Register route `path="/login"` for `LoginPage`.

### Requirements
- `useNavigate()` must be used in both components (not `<Link>`)
- The Go Back button must use a **numeric argument** `-1`
- The Go to Dashboard button must use an **object** `{ pathname: "/dashboard" }`
- Login validation must run before navigating

### Grading Criteria
- ✅ All 3 buttons in Home navigate correctly
- ✅ Numeric `-1` used for Go Back
- ✅ Object form `{ pathname }` used for Go to Dashboard
- ✅ Login validates before navigating
- ✅ Empty username shows error, does not navigate

---

## Question 11 — useSearchParams: Query Parameters
**[ 8 points ]**

### Task
Create `src/pages/dashboard/ProductSearch.jsx` and register route `path="products/search"` inside the dashboard nested routes.

This component must:

1. Read `searchParams` using `useSearchParams()`
2. Initialize a local `search` state with the current `?search=` query param value (or empty string if absent)
3. Show a text input controlled by `search` state
4. Show a "Search" button that, when clicked, navigates to the same page with the updated query: `/dashboard/products/search?search={inputValue}`
5. Display below: `<p>You searched for: {searchParams.get("search") || "nothing yet"}</p>`
6. Add a "Clear" button that navigates to `/dashboard/products/search` with no query params

### Requirements
- `useSearchParams()` and `useNavigate()` must both be used
- The URL must visibly update in the browser address bar when Search is clicked
- After refreshing the page, the search input must be pre-filled with the value from the URL
- The displayed result must reflect `searchParams.get("search")`, not just local state

### Grading Criteria
- ✅ `useSearchParams()` reads initial value from URL
- ✅ Search updates URL with `?search=` query param
- ✅ Displayed result uses `searchParams.get()` not state
- ✅ Page refresh retains the search value in input
- ✅ Clear button removes query param from URL

---

## Question 12 — useLocation: Current Location Info
**[ 6 points ]**

### Task
Update `src/layouts/DashboardLayout.jsx` footer to display **live location info** using `useLocation()`.

The footer must show all three of:
```
Location: {location.pathname}{location.search}{location.hash}
```

For example:
- On `/dashboard/users` → displays `Location: /dashboard/users`
- On `/dashboard/products/search?search=laptop` → displays `Location: /dashboard/products/search?search=laptop`
- If a hash exists → it must also appear

Then create `src/components/Breadcrumb.jsx`:
- Uses `useLocation()` to read the current `pathname`
- Splits the pathname by `/` and renders each segment as a breadcrumb
- Example: `/dashboard/users/42` → renders `home > dashboard > users > 42`
- Each segment must be plain text (not Links, just `<span>` separated by ` > `)

Add `<Breadcrumb />` between the nav and `<Outlet />` in `DashboardLayout`.

### Requirements
- `useLocation()` imported from `react-router`
- Footer updates in real time without page refresh
- Breadcrumb correctly splits and renders all path segments
- Empty segments (from leading `/`) must be filtered out

### Grading Criteria
- ✅ Footer shows live `pathname + search + hash`
- ✅ `useLocation()` used (not `window.location.href`)
- ✅ Breadcrumb renders correct segments from any nested path
- ✅ Empty strings filtered from breadcrumb split

---

## Question 13 — Index Route: Default Child Content
**[ 6 points ]**

### Task
Review the current `/dashboard` setup. Right now, visiting `/dashboard` shows whatever `Dashboard.jsx` renders inside the outlet.

Your task is to **restructure** the dashboard routing so that:

1. The `/dashboard` parent route uses `<DashboardLayout />` as `element` — layout only, no page content
2. A **separate `<Route index />`** renders `src/pages/dashboard/DashboardHome.jsx` as the default dashboard content when visiting exactly `/dashboard`
3. `DashboardHome.jsx` must display:
   - `<h2>Welcome to the Dashboard</h2>`
   - A `<ul>` with `<Link>` items to Users, Reports, and Settings sub-pages
   - `<p>Select a section above to get started.</p>`

Then add a **second index route** for a new `/settings` top-level section:
- Create `src/pages/settings/SettingsLayout.jsx` with an `<Outlet />`
- Create `src/pages/settings/SettingsHome.jsx` (index) → `<h2>Settings Overview</h2>`
- Create `src/pages/settings/SettingsProfile.jsx` → path `profile` → `<h2>Profile Settings</h2>`
- Register `/settings` in `App.jsx` with nested routes

### Requirements
- Two separate sections must each have their own `index` Route
- The index route for both `/dashboard` and `/settings` must use the `index` attribute — no `path="/"` trick
- Navigating to `/settings` must show `SettingsHome`, `/settings/profile` must show `SettingsProfile`

### Grading Criteria
- ✅ `index` attribute used for default child (not `path="/"`)
- ✅ `/dashboard` index renders `DashboardHome` with links
- ✅ `/settings` has its own layout with working index and child route
- ✅ No console errors when visiting index routes

---

## Question 14 — Link `to` Object Syntax + Full Navigation Flow
**[ 6 points ]**

### Task
Create `src/pages/dashboard/AdvancedNavDemo.jsx` and register it at `/dashboard/nav-demo`.

This component must demonstrate all three forms of the `to` prop on `<Link>`:

**Form 1 — String:**
```jsx
<Link to="/dashboard/users">Users (string)</Link>
```

**Form 2 — Object with pathname only:**
```jsx
<Link to={{ pathname: "/dashboard/reports" }}>Reports (object)</Link>
```

**Form 3 — Object with pathname + search + hash:**
```jsx
<Link to={{
  pathname: "/dashboard/products/search",
  search: "?search=keyboard",
  hash: "#results"
}}>Search Keyboards (full object)</Link>
```

Below the links, add a live display using `useLocation()`:
```
Current path: {location.pathname}
Current search: {location.search}
Current hash: {location.hash}
```

Add a NavLink to this page from `DashboardLayout`'s nav.

### Requirements
- All three `to` forms must be used — each one labeled clearly in the UI
- The full object form Link must produce a URL like `/dashboard/products/search?search=keyboard#results`
- The live location display must update immediately when navigating to this page

### Grading Criteria
- ✅ String form Link works
- ✅ Object form Link with pathname works
- ✅ Full object form with `search` and `hash` works and updates URL correctly
- ✅ Live location display reflects all three parts of the URL

---

## Question 15 — Capstone: Full SPA Mini-App
**[ 10 points ]**

### Task
This is the final integration question. You will build a complete, navigable SPA that demonstrates **every concept** from this module working together.

**Build a "TechStore" mini-app** with the following route structure:

```
/                          → Home (with useNavigate button to /store)
/about                     → About
/login                     → LoginPage (useNavigate to /store on success)
/store                     → StoreLayout (Outlet)
  index                    → StoreHome (links to /store/products, /store/orders)
  products                 → ProductList (renders list of 5 hardcoded products)
  products/search          → ProductSearch (useSearchParams for ?q= query)
  products/:productId      → ProductDetail (useParams to show product ID)
  orders                   → OrderList
  orders/:orderId          → OrderDetail (useParams)
/*                         → NotFound (star segment, last route)
```

**Requirements:**

1. **MainLayout** wraps the whole app with a top nav using `<NavLink>` to Home, About, Login, Store. The Home NavLink must use `end`.

2. **StoreLayout** has its own sub-nav using `<NavLink>` to Products and Orders, with `<Outlet />` in the middle and a footer showing `useLocation()` data (pathname + search).

3. **ProductSearch** reads `?q=` from URL via `useSearchParams()`, has an input + Search button that updates the URL, and displays `Searching for: {q}`.

4. **ProductDetail** reads `:productId` via `useParams()` and displays it. From `ProductList`, each product must be a `<Link>` to `/store/products/{id}`.

5. **LoginPage** uses `useNavigate()` — navigates to `/store` on valid input (non-empty username), shows inline error otherwise.

6. **NotFound** renders for any unmatched path and uses `useParams()` to show which path failed.

7. **Active NavLinks** — both in MainLayout and StoreLayout must show visual active state using `a.active` CSS.

8. **No `<a href>` tags anywhere** — only `<Link>` and `<NavLink>`.

**Grading Criteria:**
- ✅ All routes registered correctly with proper nesting (2pts)
- ✅ Both layouts with `<Outlet />` work, persist on navigation (2pts)
- ✅ `useParams()` works in ProductDetail AND OrderDetail (1pt)
- ✅ `useSearchParams()` works in ProductSearch (1pt)
- ✅ `useNavigate()` works in Home and LoginPage (1pt)
- ✅ `useLocation()` in StoreLayout footer updates live (1pt)
- ✅ Active NavLinks styled in both layouts, `end` on Home (1pt)
- ✅ NotFound catches all unknown routes, shows failed path (1pt)

---

---

## 📊 Score Summary Sheet

| # | Topic | Points | Score |
|---|-------|--------|-------|
| 1 | SPA vs MPA + BrowserRouter Setup | 5 | /5 |
| 2 | Basic Routing: Multiple Pages | 6 | /6 |
| 3 | Nested Routes | 8 | /8 |
| 4 | Outlet: Shared Layout | 8 | /8 |
| 5 | Route Params: useParams() | 8 | /8 |
| 6 | Multiple Route Params | 6 | /6 |
| 7 | Star Segment: Wildcard + NotFound | 7 | /7 |
| 8 | Link Component: SPA Navigation | 7 | /7 |
| 9 | NavLink: Active State Styling | 7 | /7 |
| 10 | useNavigate: Programmatic Navigation | 8 | /8 |
| 11 | useSearchParams: Query Parameters | 8 | /8 |
| 12 | useLocation: Live Location Info | 6 | /6 |
| 13 | Index Route: Default Child Content | 6 | /6 |
| 14 | Link `to` Object Syntax | 6 | /6 |
| 15 | Capstone: Full SPA Mini-App | 10 | /10 |
| | **TOTAL** | **100** | **/100** |

---

## 🏆 Final Verdict

| Score | Result |
|-------|--------|
| **90 – 100** | 🥇 **DISTINCTION** — You think in routes. Ready for advanced module. |
| **75 – 89** | ✅ **PASS** — Cleared to proceed to ReactJS Redux. |
| **60 – 74** | ⚠️ **NEAR PASS** — Remedial required on weak topics (Hooks + Layout). |
| **Below 60** | ❌ **FAIL** — Full module remedial. Repeat ReactJS Router from scratch. |

---

## 🔑 Key Concepts Checklist (Self-Review Before Submitting)

Before you submit, verify you can answer these without looking at notes:

- [ ] Can I explain why `<Link>` doesn't reload the page but `<a>` does?
- [ ] Can I nest 3 levels of Routes and keep the layouts intact?
- [ ] Can I extract `:param` and `*` from any URL using `useParams()`?
- [ ] Do I know the difference between `Link`, `NavLink`, and `useNavigate()`?
- [ ] Can I read AND write query params using `useSearchParams()`?
- [ ] Do I know when to use `index` vs `path` on a `<Route>`?
- [ ] Can I use `useLocation()` to build dynamic UI from the current URL?

If you hesitated on any of these — remedial is the right call.

---

> _"Routing is not just about URLs. It's about designing the user's journey through your application. A great frontend developer thinks in routes before they write a single component."_
> — Prof. AI

Good luck. Build the SPA. Prove you belong in the next module. 🚀
