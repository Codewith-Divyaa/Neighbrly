import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-300 bg-white px-6 py-4">
      <Link to="/" className="text-2xl font-bold">
        Neighbrly
      </Link>

      <div className="flex flex-wrap gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
      </div>

      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
        👤
      </span>
    </nav>
  );
}
