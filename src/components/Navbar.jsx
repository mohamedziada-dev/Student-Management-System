import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/students", label: "Students" },
  { to: "/courses", label: "Courses" },
  { to: "#", label: "Contact" },
  { to: "#156", label: "About" },
];

const linkClass =
  "font-medium transition-colors duration-200 text-muted-text hover:text-brand";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className="bg-nav-bg text-app-text border-b border-app-border transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between px-6 py-4">
        {/* Brand */}
        <Link to="/" className="text-2xl font-bold tracking-tight text-brand">
          SmS
        </Link>
        {/* العناصر في الموبايل (Theme Toggle + Login + Mobile Menu Button) */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* زر تبديل المظهر للموبايل */}
          <button
            onClick={toggleTheme}
            type="button"
            className="p-2 rounded-lg border border-app-border bg-card-bg text-app-text hover:bg-app-bg transition-all active:scale-95"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <Link
            to="/login"
            className="rounded-lg bg-success px-3.5 py-1.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            Login
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="main-navigation"
            className="cursor-pointer rounded-lg border border-app-border p-2 text-app-text transition hover:bg-app-bg"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
        {/* Collapsible content */}
        <div
          id="main-navigation"
          className={`${
            open ? "flex" : "hidden"
          } w-full flex-col gap-4 pt-4 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:pt-0`}
        >
          {/* Links */}
          <ul className="flex flex-col gap-2 lg:ml-8 lg:flex-row lg:gap-6">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Search form + Theme Toggle + Desktop Login */}
          <div className="flex flex-col gap-3 lg:ml-auto lg:flex-row lg:items-center">
            {/* Search form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Search..."
                className="w-full lg:w-48 rounded-lg border border-app-border bg-card-bg px-3 py-1.5 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-brand-hover transition-colors"
              >
                Search
              </button>
            </form>

            {/* زر تبديل المظهر للشاشات الكبيرة */}
            <button
              onClick={toggleTheme}
              type="button"
              className=" cursor-pointer hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-app-border bg-card-bg text-app-text hover:bg-app-bg transition-all active:scale-95 text-sm font-medium"
            >
              {theme === "dark" ? (
                <>
                  <span className="text-amber-400 ">☀️</span> Light
                </>
              ) : (
                <>
                  <span className="text-indigo-500">🌙</span> Dark
                </>
              )}
            </button>

            {/* Login Link Desktop */}
            <Link
              to="/login"
              className="hidden lg:block rounded-lg bg-success px-5 py-1.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
