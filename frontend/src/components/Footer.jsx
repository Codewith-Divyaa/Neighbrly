import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t border-gray-300 bg-gray-100 px-6 py-6 md:flex-row">
      <div className="flex gap-6">
        <Link to="/about">About</Link>
        <a href="#">Contact</a>
        <a href="#">Privacy</a>
      </div>

      <p>© 2026 Neighbrly</p>

      <div className="flex gap-3">
        <span className="h-8 w-8 rounded-full bg-gray-400"></span>
        <span className="h-8 w-8 rounded-full bg-gray-400"></span>
        <span className="h-8 w-8 rounded-full bg-gray-400"></span>
      </div>
    </footer>
  );
}
