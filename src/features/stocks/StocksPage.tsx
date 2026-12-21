
import { useEffect, useMemo, useState } from "react";
import { Search, Package, RefreshCw } from "lucide-react";
import { getAllStocks, type Stock } from "./stockService";

function StocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  useEffect(() => {
    fetchStocks();
  }, []);

  const filteredStocks = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return stocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(searchText) ||
        stock.companyName.toLowerCase().includes(searchText) ||
        (stock.sector ?? "").toLowerCase().includes(searchText)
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

        <div className="stocks-count">
          <Package size={18} />
          <span>{stocks.length} Stocks</span>
        </div>
      </div>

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
              </tr>
            </thead>

            <tbody>
              {filteredStocks.map((stock) => (
                <tr key={stock.id}>
                  <td>
                    <div className="stock-symbol">{stock.symbol}</div>
                    <div className="stock-company">
                      {stock.companyName}
                    </div>
                  </td>

                  <td>{stock.exchange}</td>
                  <td>{stock.sector || "—"}</td>
                  <td>{formatCurrency(stock.currentPrice)}</td>

                  <td>
                    <span
                      className={`customer-status ${
                        stock.isActive
                          ? "status-active"
                          : "status-suspended"
                      }`}
                    >
                      {stock.isActive ? "ACTIVE" : "INACTIVE"}
                    </span>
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
