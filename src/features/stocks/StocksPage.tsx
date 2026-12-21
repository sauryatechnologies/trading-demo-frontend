import { useEffect, useMemo, useState } from "react";
import { Search, Package, RefreshCw, Plus, Pencil, Ban } from "lucide-react";

import StockForm from "./StockForm";

import {
  getAllStocks,
  createStock,
  updateStock,
  deactivateStock,
  type Stock,
  type CreateStockRequest,
} from "./stockService";

function StocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingStock, setEditingStock] = useState<Stock | null>(null);

  async function fetchStocks() {
    try {
      setLoading(true);
      setError("");

      const data = await getAllStocks();
      setStocks(data);
    } catch (err) {
      console.error("Stock API error:", err);
      setError("Unable to load stocks. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateStock(stockData: CreateStockRequest) {
    await createStock(stockData);
    setShowForm(false);
    await fetchStocks();
  }

  async function handleUpdateStock(stockData: CreateStockRequest) {
    if (!editingStock) return;

    await updateStock(editingStock.id, stockData);
    setEditingStock(null);
    await fetchStocks();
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

  useEffect(() => {
    fetchStocks();
  }, []);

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

      {error && <div className="customers-error">{error}</div>}

      <div className="stocks-table-container">
        {loading ? (
          <div className="customers-message">Loading stocks...</div>
        ) : filteredStocks.length === 0 ? (
          <div className="customers-message">
            {search ? "No matching stocks found." : "No stocks found."}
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
