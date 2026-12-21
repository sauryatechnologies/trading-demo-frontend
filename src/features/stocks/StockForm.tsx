import { useState } from "react";
import type { CreateStockRequest, Exchange, Stock } from "./stockService";

interface StockFormProps {
  onSubmit: (stockData: CreateStockRequest) => Promise<void>;
  onCancel: () => void;
  initialData?: Stock;
}

function StockForm({ onSubmit, onCancel, initialData }: StockFormProps) {
  const [symbol, setSymbol] = useState(initialData?.symbol ?? "");
  const [companyName, setCompanyName] = useState(
    initialData?.companyName ?? "",
  );
  const [exchange, setExchange] = useState<Exchange>(
    initialData?.exchange ?? "NSE",
  );
  const [sector, setSector] = useState(initialData?.sector ?? "");
  const [currentPrice, setCurrentPrice] = useState(
    initialData?.currentPrice ?? "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const price = Number(currentPrice);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid price greater than zero.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await onSubmit({
        symbol: symbol.trim().toUpperCase(),
        companyName: companyName.trim(),
        exchange,
        sector: sector.trim() || null,
        currentPrice: price,
      });
    } catch (err) {
      console.error("Create stock error:", err);
      setError(
        "Unable to create stock. Please check the details and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="stock-form" onSubmit={handleSubmit}>
      <div className="stock-form-grid">
        <div className="stock-form-field">
          <label htmlFor="stock-symbol">Symbol</label>
          <input
            id="stock-symbol"
            value={symbol}
            onChange={(event) => setSymbol(event.target.value)}
            placeholder="e.g. TCS"
            required
            disabled={!!initialData}
          />
        </div>

        <div className="stock-form-field">
          <label htmlFor="stock-company">Company Name</label>
          <input
            id="stock-company"
            value={companyName}
            onChange={(event) => setCompanyName(event.target.value)}
            placeholder="e.g. Tata Consultancy Services"
            required
          />
        </div>

        <div className="stock-form-field">
          <label htmlFor="stock-exchange">Exchange</label>
          <select
            id="stock-exchange"
            value={exchange}
            onChange={(event) => setExchange(event.target.value as Exchange)}
          >
            <option value="NSE">NSE</option>
            <option value="BSE">BSE</option>
          </select>
        </div>

        <div className="stock-form-field">
          <label htmlFor="stock-sector">Sector</label>
          <input
            id="stock-sector"
            value={sector}
            onChange={(event) => setSector(event.target.value)}
            placeholder="e.g. IT"
          />
        </div>

        <div className="stock-form-field">
          <label htmlFor="stock-price">Current Price (₹)</label>
          <input
            id="stock-price"
            type="number"
            min="0.0001"
            step="0.0001"
            value={currentPrice}
            onChange={(event) => setCurrentPrice(event.target.value)}
            placeholder="e.g. 3500"
            required
          />
        </div>
      </div>

      {error && <div className="customers-error">{error}</div>}

      <div className="stock-form-actions">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="primary-button" disabled={loading}>
          {loading
            ? "Saving..."
            : initialData
              ? "Update Stock"
              : "Create Stock"}
        </button>
      </div>
    </form>
  );
}

export default StockForm;
