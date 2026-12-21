
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="main-wrapper">
        <Topbar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
