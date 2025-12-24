import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Header() {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <header className="shadow-md w-full h-[64px] flex items-center justify-center">
      <nav className="w-full flex items-center justify-between px-16 py-4">
        <Link className="italic font-semibold text-2xl">Logo</Link>
        <ul className="flex items-center justify-center gap-12">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${
                  isActive ? "text-orange-700" : "text-gray-800"
                } transition-colors duration-200 text-lg font-medium`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `${
                  isActive ? "text-orange-700" : "text-gray-800"
                } transition-colors duration-200 text-lg font-medium`
              }
            >
              Profile
            </NavLink>
          </li>
          {isAuthenticated ? (
            <li>
              <button
                onClick={logout}
                className="text-gray-800 transition-colors duration-200 text-lg font-medium hover:text-orange-700"
              >
                Logout
              </button>
            </li>
          ) : (
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `${
                    isActive ? "text-orange-700" : "text-gray-800"
                  } transition-colors duration-200 text-lg font-medium`
                }
              >
                Login
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
