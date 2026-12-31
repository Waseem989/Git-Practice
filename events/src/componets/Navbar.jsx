import { Link } from "react-router";

function Navbar() {
  return (
    <nav
      className="flex items-center  gap-3 justify-center
     bg-white px-6 py-4 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Events
        </Link>
        <Link
          to="/Forms"
          type="button"
          className="rounded-lg  px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 border border-slate-300"
        >
          Forms Function
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
