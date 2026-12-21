
import { Bell, Search } from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back, Admin!</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <Search size={17} />
          <input placeholder="Search anything..." />
        </div>

        <button className="notification-button">
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
