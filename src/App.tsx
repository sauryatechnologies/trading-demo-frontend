
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./features/auth/LoginPage";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import DashboardPage from "./features/dashboard/DashboardPage";
import CustomersPage from "./features/customers/CustomersPage";
import StocksPage from "./features/stocks/StocksPage";
import OrdersPage from "./features/orders/OrdersPage";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={
              <AdminLayout>
                <DashboardPage />
              </AdminLayout>
            }
          />

          <Route
            path="/customers"
            element={
              <AdminLayout>
                <CustomersPage />
              </AdminLayout>
            }
          />

          <Route
            path="/stocks"
            element={
              <AdminLayout>
                <StocksPage />
              </AdminLayout>
            }
          />

          <Route
            path="/orders"
            element={
              <AdminLayout>
                <OrdersPage />
              </AdminLayout>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
