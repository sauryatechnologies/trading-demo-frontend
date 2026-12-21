
import {
  Users,
  UserCheck,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Customers",
    value: "1",
    description: "Registered customers",
    icon: Users,
    trend: "+12%",
    positive: true,
  },
  {
    title: "Active Customers",
    value: "1",
    description: "Currently active",
    icon: UserCheck,
    trend: "+8%",
    positive: true,
  },
  {
    title: "Active Stocks",
    value: "1",
    description: "Available for trading",
    icon: TrendingUp,
    trend: "+4%",
    positive: true,
  },
  {
    title: "Executed Orders",
    value: "2",
    description: "Successfully executed",
    icon: Activity,
    trend: "+15%",
    positive: true,
  },
];

function DashboardPage() {
  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Overview</h1>
          <p>Here's what's happening with your trading platform.</p>
        </div>

        <span className="date-label">Admin Overview</span>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.positive ? ArrowUpRight : ArrowDownRight;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-card-top">
                <div className="stat-icon">
                  <Icon size={21} />
                </div>
                <span className="stat-trend">
                  <TrendIcon size={15} />
                  {stat.trend}
                </span>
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
          <p className="panel-subtitle">Total executed order value</p>
          <div className="volume-value">₹22,875</div>
          <span className="volume-caption">Across all executed orders</span>
        </section>

        <section className="dashboard-panel activity-panel">
          <h2>Platform Activity</h2>
          <p className="panel-subtitle">Current platform summary</p>

          <div className="activity-row">
            <span>Customer accounts</span>
            <strong>1</strong>
          </div>

          <div className="activity-row">
            <span>Active stocks</span>
            <strong>1</strong>
          </div>

          <div className="activity-row">
            <span>Executed orders</span>
            <strong>2</strong>
          </div>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
