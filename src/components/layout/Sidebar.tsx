
import {
  LayoutDashboard,
  Users,
  Package,
  ClipboardList,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { logoutAdmin } from "../../features/auth/authService";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Customers", icon: Users },
  { label: "Stocks", icon: Package },
  { label: "Orders", icon: ClipboardList },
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
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                href="#"
                key={item.label}
                className={`sidebar-link ${index === 0 ? "active" : ""}`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button
          type="button"
          className="sidebar-link"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

        <div className="sidebar-version">Trading Platform v1.0</div>
      </div>
    </aside>
  );
}

export default Sidebar;
