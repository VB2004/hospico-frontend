import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((s: RootState) => Boolean(s.auth.token));

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900/60 backdrop-blur border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-slate-100">
          Hospico
        </Link>
        <div className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <Link
                className="px-3 py-1.5 rounded hover:bg-slate-800"
                to="/login"
              >
                Login
              </Link>
              <Link
                className="px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white"
                to="/signup"
              >
                Sign up
              </Link>
            </>
          ) : (
            <>
              <Link
                className="px-3 py-1.5 rounded hover:bg-slate-800"
                to="/dashboard"
              >
                Dashboard
              </Link>
              <button
                className="px-3 py-1.5 rounded bg-rose-600 hover:bg-rose-500 text-white"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
