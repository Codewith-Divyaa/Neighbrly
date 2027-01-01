import { Link, NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => (isActive ? "font-bold underline" : "");

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 bg-white px-6 py-4">
      <Link to="/" className="text-2xl font-bold">
        Neighbrly
      </Link>

      <div className="flex flex-wrap gap-6">
        <NavLink to="/" className={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkStyle}>
          About
        </NavLink>
        <NavLink to="/dashboard" className={linkStyle}>
          Dashboard
        </NavLink>
        <NavLink to="/login" className={linkStyle}>
          Login
        </NavLink>
      </div>

      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
        👤
      </span>
    </nav>
  );
}
