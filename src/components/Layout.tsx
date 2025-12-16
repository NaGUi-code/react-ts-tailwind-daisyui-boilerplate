import { Outlet, Link, useLocation } from "react-router-dom";

export default function Layout() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-base-100">
      {/* Navigation */}
      <nav className="navbar bg-base-300 shadow-lg sticky top-0 z-50">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl">
            React Router + Query
          </Link>
        </div>
        <div className="flex-none gap-2">
          <div className="flex gap-4">
            <Link
              to="/"
              className={`btn btn-sm ${
                isActive("/") ? "btn-primary" : "btn-ghost"
              }`}
            >
              Home
            </Link>
      
            <Link
              to="/about"
              className={`btn btn-sm ${
                isActive("/about") ? "btn-primary" : "btn-ghost"
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer footer-center bg-base-300 text-base-content p-4 mt-auto">
        <aside>
          <p>
            © 2025 React + Router + TanStack Query Boilerplate. All rights
            reserved.
          </p>
        </aside>
      </footer>
    </div>
  );
}
