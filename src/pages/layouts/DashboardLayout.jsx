import { NavLink, Outlet } from "react-router";

export const DashboardLayout = () => {
  return (
    <>
      <h1>Dashboard Panel</h1>
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/dashboard/users">Users</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
      <p>© 2026 MyApp</p>
    </>
  );
};
