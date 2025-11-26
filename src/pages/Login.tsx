import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store/store";
import { login } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";
import type { RootState } from "../store/store";

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { status, isAuthenticated, initialized } = useSelector(
    (s: RootState) => s.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 Redirect when user is already logged in OR after refresh
  useEffect(() => {
    if (initialized && isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [initialized, isAuthenticated, navigate]);

  const handleLogin = async () => {
    const resultAction = await dispatch(login({ email, password }));
    if (login.fulfilled.match(resultAction)) {
      navigate("/dashboard", { replace: true });
    }
  };

  // 🔥 Show loader until auth slice finishes checking cookies
  if (!initialized) {
    return <div>Loading...</div>;
  }

  // If user is authenticated, UI won’t reach here because useEffect redirects.
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center bg-gray-100">
      <div className="flex w-ful bg-white rounded-lg shadow-xl overflow-hidden">
        
        {/* left panel (unchanged) */}
        <div
          className="hidden md:flex flex-1 bg-cover bg-center items-center p-8 text-white relative"
          style={{
            backgroundImage: `url('/path/to/your/background-image.jpg')`
          }}
        >
          <div className="absolute inset-0 bg-blue-900 opacity-80 z-0"></div>
          <div className="relative z-10">
            <h1 className="text-4xl font-bold mb-4">A Smarter Way to Access Healthcare</h1>
            <p className="text-lg">
              Revolutionizing healthcare accessibility by instantly connecting
              patients to trusted hospitals and clinics around them.
            </p>
          </div>
        </div>

        {/* right panel, unchanged */}
        <div className="w-full md:w-1/2 flex items-center justify-center sm:p-8">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-semibold mb-2 text-gray-900 text-center">
              Welcome!
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Please enter your email and password to continue
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
              className="space-y-4"
            >
              <input
                className="w-full px-4 py-2 rounded-md border"
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                className="w-full px-4 py-2 rounded-md border"
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="submit"
                className="w-full px-4 py-3 rounded-md bg-blue-600 text-white"
                disabled={!email || !password || status === "loading"}
              >
                {status === "loading" ? "Logging in..." : "Continue →"}
              </button>
            </form>

            <div className="flex items-center my-6">
              <hr className="flex-grow border-t border-gray-300" />
              <span className="px-3 text-gray-500 text-sm">Or sign in as</span>
              <hr className="flex-grow border-t border-gray-300" />
            </div>

            <div className="space-y-4">
              <Link
                to="/partner-login"
                className="w-full flex items-center justify-center p-3 rounded-md border"
              >
                Hospital Partner <span className="ml-auto text-xl">→</span>
              </Link>

              <button
                className="w-full flex items-center justify-between p-3 rounded-md border text-gray-400"
                disabled
              >
                Doctor <span className="ml-auto text-sm">Coming Soon</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 text-center mt-6">
              <Link className="text-blue-600" to="/signup">
                New User? Signup!
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
