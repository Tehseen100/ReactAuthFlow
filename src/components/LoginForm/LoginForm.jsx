import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { login, isCredentialValid, isAuthenticated } = useContext(AuthContext);

  const navigate = useNavigate();

  const loginHandler = (e) => {
    e.preventDefault();
    login({ username, password });
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/profile");
    }
  }, [isAuthenticated, navigate]);

  const isDisabled = !username || !password;

  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-lg">
      <h2 className="mb-8 text-center text-3xl font-semibold text-gray-800">
        Login
      </h2>

      <form onSubmit={loginHandler} className="space-y-5">
        {/* Username */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-300"
          />
        </div>

        {/* Password */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-300"
          />
        </div>

        {!isCredentialValid && (
          <p className="text-red-600">Invalid Credentials</p>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={isDisabled}
          className={`w-full rounded-lg py-2 font-medium text-white transition
            ${
              isDisabled
                ? "cursor-not-allowed bg-gray-500"
                : "bg-gray-800 hover:bg-gray-900"
            }`}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
