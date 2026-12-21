
import {
  LayoutDashboard,
  Users,
  Package,
  ClipboardList,
  LogOut,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Customers", icon: Users },
  { label: "Stocks", icon: Package },
  { label: "Orders", icon: ClipboardList },
];

function Sidebar() {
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
        <a href="#" className="sidebar-link">
          <LogOut size={19} />
          <span>Logout</span>
        </a>
        <div className="sidebar-version">Trading Platform v1.0</div>
      </div>
    </aside>
  );
}

export default Sidebar;
