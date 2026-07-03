import { useNavigate, Link } from "react-router-dom";
import { getUser, clearUser } from "../auth";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearUser();
    navigate("/login", { replace: true });
  };

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          to="/movies"
          className="text-lg font-semibold tracking-[0.25em] text-neutral-900"
        >
          CINEMA
        </Link>

        <div className="flex items-center gap-5">
           <Link
            to="/movies"
            className="text-sm font-medium text-neutral-900 underline-offset-4 transition hover:underline"
          >
            Movies
          </Link>
          <Link
            to="/history"
            className="text-sm font-medium text-neutral-900 underline-offset-4 transition hover:underline"
          >
            History
          </Link>
          {user && (
            <span className="hidden text-sm text-neutral-500 sm:inline">
              {user.username}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-neutral-900 underline-offset-4 transition hover:underline"
          >
            Keluar
          </button>
        </div>
      </div>
    </header>
  );
}
