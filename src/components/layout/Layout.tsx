import { NavLink, Outlet } from "react-router-dom";

/** Отображает общую оболочку приложения. */
export default function Layout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="brand">Dental Data Explorer</div>

        <nav className="navigation">
          <NavLink to="/" end>
            Обзор
          </NavLink>

          <NavLink to="/cases">Клинические случаи</NavLink>

          <NavLink to="/analytics">Аналитика</NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
