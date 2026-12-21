
import { useEffect, useState } from "react";
import {
  RefreshCw,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getAllOrders,
  type Order,
  type OrderSide,
  type OrderStatus,
  type OrderPagination,
} from "./orderService";

function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [pagination, setPagination] = useState<OrderPagination | null>(null);

  const [side, setSide] = useState<OrderSide | "">("");
  const [status, setStatus] = useState<OrderStatus | "">("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const limit = 10;

  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");

      const response = await getAllOrders({
        side: side || undefined,
        status: status || undefined,
        page,
        limit,
      });

      setOrders(response.orders);
      setPagination(response.pagination);
    } catch (err) {
      console.error("Orders API error:", err);
      setError("Unable to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchOrders();
  }, [side, status, page]);

  function handleSideChange(value: OrderSide | "") {
    setSide(value);
    setPage(1);
  }

  function handleStatusChange(value: OrderStatus | "") {
    setStatus(value);
    setPage(1);
  }

  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase().trim();

    return (
      order.user.fullName.toLowerCase().includes(searchText) ||
      order.user.email.toLowerCase().includes(searchText) ||
      order.stock.symbol.toLowerCase().includes(searchText) ||
      order.stock.companyName.toLowerCase().includes(searchText)
    );
  });

  function formatCurrency(value: string | null) {
    if (value === null) return "—";

    return Number(value).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function formatDate(value: string | null) {
    if (!value) return "—";

    return new Date(value).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="orders-page">
      <div className="page-heading">
        <div>
          <h1>Orders</h1>
          <p>Monitor and manage customer trading orders.</p>
        </div>

        <div className="orders-count">
          Total Orders: {pagination?.total ?? 0}
        </div>
      </div>

      <div className="orders-toolbar">
        <div className="orders-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search customer or stock..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={side}
          onChange={(event) =>
            handleSideChange(event.target.value as OrderSide | "")
          }
        >
          <option value="">All Types</option>
          <option value="BUY">BUY</option>
          <option value="SELL">SELL</option>
        </select>

        <select
          value={status}
          onChange={(event) =>
            handleStatusChange(event.target.value as OrderStatus | "")
          }
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="EXECUTED">Executed</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="REJECTED">Rejected</option>
        </select>

        <button
          className="refresh-button"
          onClick={fetchOrders}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && <div className="customers-error">{error}</div>}

      <div className="orders-table-container">
        {loading ? (
          <div className="customers-message">Loading orders...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="customers-message">
            {search ? "No matching orders found." : "No orders found."}
          </div>
        ) : (
          <table className="orders-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Stock</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Execution Price</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Order Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <div className="order-customer-name">
                      {order.user.fullName}
                    </div>
                    <div className="order-customer-email">
                      {order.user.email}
                    </div>
                  </td>

                  <td>
                    <div className="stock-symbol">{order.stock.symbol}</div>
                    <div className="stock-company">
                      {order.stock.companyName}
                    </div>
                  </td>

                  <td>
                    <span
                      className={`order-side ${
                        order.side === "BUY" ? "order-buy" : "order-sell"
                      }`}
                    >
                      {order.side}
                    </span>
                  </td>

                  <td>{order.quantity}</td>

                  <td>{formatCurrency(order.executionPrice)}</td>

                  <td>{formatCurrency(order.totalAmount)}</td>

                  <td>
                    <span
                      className={`customer-status order-status-${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td>{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="orders-pagination">
        <span>
          Page {pagination?.page ?? 1} of {pagination?.totalPages ?? 1}
        </span>

        <div>
          <button
            type="button"
            className="secondary-button"
            disabled={loading || page <= 1}
            onClick={() => setPage((current) => current - 1)}
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <button
            type="button"
            className="secondary-button"
            disabled={
              loading ||
              !pagination ||
              page >= pagination.totalPages
            }
            onClick={() => setPage((current) => current + 1)}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrdersPage;
