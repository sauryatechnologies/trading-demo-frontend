
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Package,
  RefreshCw,
  Plus,
  Pencil,
  Ban,
  CheckCircle,
} from "lucide-react";

import StockForm from "./StockForm";

import {
  getAllStocks,
  createStock,
  updateStock,
  deactivateStock,
  reactivateStock,
  type Stock,
  type CreateStockRequest,
} from "./stockService";

type StockStatus = "active" | "inactive";

function StocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingStock, setEditingStock] = useState<Stock | null>(null);
  const [stockStatus, setStockStatus] = useState<StockStatus>("active");

  async function fetchStocks() {
    try {
      setLoading(true);
      setError("");

      const data = await getAllStocks(stockStatus === "active");
      setStocks(data);
    } catch (err) {
      console.error("Stock API error:", err);
      setError("Unable to load stocks. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateStock(stockData: CreateStockRequest) {
    try {
      await createStock(stockData);
      setShowForm(false);

      if (stockStatus !== "active") {
        setStockStatus("active");
      } else {
        await fetchStocks();
      }
    } catch (err) {
      console.error("Create stock error:", err);
      setError("Unable to create stock. Please try again.");
    }
  }

  async function handleUpdateStock(stockData: CreateStockRequest) {
    if (!editingStock) return;

    try {
      await updateStock(editingStock.id, stockData);
      setEditingStock(null);
      await fetchStocks();
    } catch (err) {
      console.error("Update stock error:", err);
      setError("Unable to update stock. Please try again.");
    }
  }

  async function handleDeactivateStock(stockId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this stock?",
    );

    if (!confirmed) return;

    try {
      await deactivateStock(stockId);
      await fetchStocks();
    } catch (err) {
      console.error("Deactivate stock error:", err);
      setError("Unable to deactivate stock. Please try again.");
    }
  }

  async function handleReactivateStock(stockId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to activate this stock?",
    );

    if (!confirmed) return;

    try {
      await reactivateStock(stockId);
      await fetchStocks();
    } catch (err) {
      console.error("Reactivate stock error:", err);
      setError("Unable to activate stock. Please try again.");
    }
  }

  useEffect(() => {
    fetchStocks();
  }, [stockStatus]);

  const filteredStocks = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return stocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(searchText) ||
        stock.companyName.toLowerCase().includes(searchText) ||
        (stock.sector ?? "").toLowerCase().includes(searchText),
    );
  }, [stocks, search]);

  function formatCurrency(value: string | number) {
    return Number(value).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  return (
    <div className="stocks-page">
      <div className="page-heading">
        <div>
          <h1>Stocks</h1>
          <p>Manage available stocks in the trading platform.</p>
        </div>

        <div className="stock-heading-actions">
          <div className="stocks-count">
            <Package size={18} />
            <span>{stocks.length} Stocks</span>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setEditingStock(null);
              setShowForm(true);
            }}
          >
            <Plus size={17} />
            Add Stock
          </button>
        </div>
      </div>

      {(showForm || editingStock) && (
        <div className="stock-form-section">
          <div className="stock-form-heading">
            <h2>{editingStock ? "Edit Stock" : "Add New Stock"}</h2>
            <p>
              {editingStock
                ? "Update the stock information below."
                : "Enter the stock information below."}
            </p>
          </div>

          <StockForm
            onSubmit={editingStock ? handleUpdateStock : handleCreateStock}
            onCancel={() => {
              setShowForm(false);
              setEditingStock(null);
            }}
            initialData={editingStock ?? undefined}
          />
        </div>
      )}

      <div className="stocks-toolbar">
        <div className="stocks-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by symbol, company or sector..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <button
          className="refresh-button"
          onClick={fetchStocks}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="stock-status-filter">
        <button
          type="button"
          className={stockStatus === "active" ? "selected" : ""}
          onClick={() => setStockStatus("active")}
        >
          Active Stocks
        </button>

        <button
          type="button"
          className={stockStatus === "inactive" ? "selected" : ""}
          onClick={() => setStockStatus("inactive")}
        >
          Inactive Stocks
        </button>
      </div>

      {error && <div className="customers-error">{error}</div>}

      <div className="stocks-table-container">
        {loading ? (
          <div className="customers-message">Loading stocks...</div>
        ) : filteredStocks.length === 0 ? (
          <div className="customers-message">
            {search
              ? "No matching stocks found."
              : `No ${stockStatus} stocks found.`}
          </div>
        ) : (
          <table className="stocks-table">
            <thead>
              <tr>
                <th>Stock</th>
                <th>Exchange</th>
                <th>Sector</th>
                <th>Current Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStocks.map((stock) => (
                <tr key={stock.id}>
                  <td>
                    <div className="stock-symbol">{stock.symbol}</div>
                    <div className="stock-company">{stock.companyName}</div>
                  </td>

                  <td>{stock.exchange}</td>
                  <td>{stock.sector || "—"}</td>
                  <td>{formatCurrency(stock.currentPrice)}</td>

                  <td>
                    <span
                      className={`customer-status ${
                        stock.isActive ? "status-active" : "status-suspended"
                      }`}
                    >
                      {stock.isActive ? "ACTIVE" : "INACTIVE"}
                    </span>
                  </td>

                  <td>
                    <div className="stock-row-actions">
                      {stock.isActive ? (
                        <>
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => {
                              setShowForm(false);
                              setEditingStock(stock);
                            }}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>

                          <button
                            type="button"
                            className="danger-button"
                            onClick={() => handleDeactivateStock(stock.id)}
                          >
                            <Ban size={15} />
                            Deactivate
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="secondary-button"
                          onClick={() => handleReactivateStock(stock.id)}
                        >
                          <CheckCircle size={15} />
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StocksPage;
