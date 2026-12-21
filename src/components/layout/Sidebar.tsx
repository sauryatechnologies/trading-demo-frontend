import {
  LayoutDashboard,
  Users,
  Package,
  ClipboardList,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { logoutAdmin } from "../../features/auth/authService";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Customers", icon: Users, path: "/customers" },
];

function Sidebar() {
  const navigate = useNavigate();

  async function handleLogout() {
    const refreshToken = localStorage.getItem("refreshToken");

    try {
      if (refreshToken) {
        await logoutAdmin(refreshToken);
      }
    } catch (error) {
      console.error("Backend logout failed:", error);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("adminUser");

      navigate("/login", { replace: true });
    }
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">T</div>
        <div>
          <h2>TradeFlow</h2>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">MENU</span>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.label}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <NavLink
            to="/stocks"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Package size={19} />
            <span>Stocks</span>
          </NavLink>

          <div className="sidebar-link" style={{ opacity: 0.5 }}>
            <ClipboardList size={19} />
            <span>Orders (Coming Soon)</span>
          </div>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button type="button" className="sidebar-link" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>

        <div className="sidebar-version">Trading Platform v1.0</div>
      </div>
    </aside>
  );
}

export default Sidebar;
