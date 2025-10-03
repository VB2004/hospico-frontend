import { useState } from "react";
import { useAppDispatch } from "../store/store";
import { signup } from "../features/auth/authSlice";
import { Link } from "react-router-dom";

const Signup = () => {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(signup({ email, password, name }));
  };

  return (
    <div className="grid place-items-center min-h-[calc(100vh-64px)] px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-[var(--card)] rounded-lg p-6 shadow border border-slate-800"
      >
        <h1 className="text-2xl font-semibold mb-4">Sign up</h1>
        <div className="space-y-3">
          <input
            className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="w-full px-3 py-2 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60"
            disabled={!email || !password}
          >
            Create account
          </button>
          <p className="text-sm text-slate-400">
            Have an account?{" "}
            <Link className="text-indigo-400" to="/login">
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Signup;
