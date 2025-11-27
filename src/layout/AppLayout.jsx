import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../core/authContext.jsx";

const NAV_ITEMS = [
  { path: "/dashboard", label: "Dashboard", roles: [] },
  { path: "/areas", label: "Areas", roles: ["2"] },
  { path: "/map", label: "Map", roles: [] }
];

export default function AppLayout({ children }) {
  const auth = useAuth();

  const allowedNav = NAV_ITEMS.filter((item) => {
    if (!item.roles || item.roles.length === 0) return true;
    return item.roles.some((r) => auth.roles.includes(r));
  });

  return (
    <div className="app-shell d-flex flex-column">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand">iSUM React Admin</span>
          <div className="d-flex align-items-center">
            <span className="navbar-text me-3">{auth.userName}</span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={auth.logout}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="flex-grow-1">
        <div className="container-fluid h-100">
          <div className="row h-100">
            <div className="col-12 col-md-3 col-xl-2 bg-white app-sidebar pt-3">
              <ul className="nav nav-pills flex-column">
                {allowedNav.map((item) => (
                  <li className="nav-item" key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        "nav-link" + (isActive ? " active" : "")
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <main className="col-12 col-md-9 col-xl-10 bg-light app-content">
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
