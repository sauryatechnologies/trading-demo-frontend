
import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  getDashboardStats,
  type DashboardStats,
} from "./dashboardService";

function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboard() {
      try {
        setLoading(true);
        setError("");

        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error("Dashboard API error:", err);
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboard();
  }, []);

  const statCards = [
    {
      title: "Total Customers",
      value: stats?.totalCustomers ?? 0,
      description: "Registered customers",
      icon: Users,
    },
    {
      title: "Active Customers",
      value: stats?.activeCustomers ?? 0,
      description: "Currently active",
      icon: UserCheck,
    },
    {
      title: "Active Stocks",
      value: stats?.activeStocks ?? 0,
      description: "Available for trading",
      icon: TrendingUp,
    },
    {
      title: "Executed Orders",
      value: stats?.executedOrders ?? 0,
      description: "Successfully executed",
      icon: Activity,
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Overview</h1>
          <p>Here's what's happening with your trading platform.</p>
        </div>

        <span className="date-label">Admin Overview</span>
      </div>

      {loading ? (
        <p>Loading dashboard statistics...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className="stat-card-top">
                    <div className="stat-icon">
                      <Icon size={21} />
                    </div>
                  </div>

                  <h3>{stat.title}</h3>
                  <div className="stat-value">{stat.value}</div>
                  <p>{stat.description}</p>
                </div>
              );
            })}
          </div>

          <div className="dashboard-bottom-grid">
            <section className="dashboard-panel">
              <h2>Trading Volume</h2>
              <p className="panel-subtitle">
                Total executed order value
              </p>
              <div className="volume-value">
                {Number(stats?.totalTradingVolume ?? 0).toLocaleString(
                  "en-IN",
                  {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 2,
                  }
                )}
              </div>
              <span className="volume-caption">
                Across all executed orders
              </span>
            </section>

            <section className="dashboard-panel activity-panel">
              <h2>Platform Activity</h2>
              <p className="panel-subtitle">
                Current platform summary
              </p>

              <div className="activity-row">
                <span>Customer accounts</span>
                <strong>{stats?.totalCustomers ?? 0}</strong>
              </div>

              <div className="activity-row">
                <span>Active stocks</span>
                <strong>{stats?.activeStocks ?? 0}</strong>
              </div>

              <div className="activity-row">
                <span>Executed orders</span>
                <strong>{stats?.executedOrders ?? 0}</strong>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}

export default DashboardPage;
