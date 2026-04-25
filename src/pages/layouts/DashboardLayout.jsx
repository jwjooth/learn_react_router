import { Outlet } from "react-router";

export const DashboardLayout = () => {
  return (
    <>
      <h1>Dashboard Panel</h1>
      <nav>
        <ul>
          <li>
            <a href="/dashboard">Dashboard</a>
          </li>
          <li>
            <a href="/dashboard/users">Users</a>
          </li>
          <li>
            <a href="/dashboard/reports">Reports</a>
          </li>
          <li>
            <a href="/dashboard/settings">Settings</a>
          </li>
        </ul>
      </nav>
      <Outlet />
      <p>© 2026 MyApp</p>
    </>
  );
};
