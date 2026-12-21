
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./features/dashboard/DashboardPage";
import "./App.css";

function App() {
  return (
    <AdminLayout>
      <DashboardPage />
    </AdminLayout>
  );
}

export default App;
