
import { useEffect, useMemo, useState } from "react";
import { Search, Users, RefreshCw } from "lucide-react";
import {
  getAllCustomers,
  updateCustomerStatus,
  type Customer,
} from "./customerService";

function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function fetchCustomers() {
    try {
      setLoading(true);
      setError("");

      const data = await getAllCustomers();
      setCustomers(data);
    } catch (err) {
      console.error("Customer API error:", err);
      setError("Unable to load customers. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return customers.filter(
      (customer) =>
        customer.fullName.toLowerCase().includes(searchText) ||
        customer.email.toLowerCase().includes(searchText)
    );
  }, [customers, search]);

  async function handleStatusChange(customer: Customer) {
    const newStatus =
      customer.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";

    try {
      setUpdatingId(customer.id);
      setError("");

      const updatedCustomer = await updateCustomerStatus(
        customer.id,
        newStatus
      );

      setCustomers((previous) =>
        previous.map((item) =>
          item.id === customer.id ? { ...item, ...updatedCustomer } : item
        )
      );
    } catch (err) {
      console.error("Customer status update error:", err);
      setError("Unable to update customer status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  }

  function formatCurrency(value: string | number | undefined) {
    return Number(value ?? 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });
  }

  return (
    <div className="customers-page">
      <div className="page-heading">
        <div>
          <h1>Customers</h1>
          <p>Manage registered customer accounts.</p>
        </div>

        <div className="customers-count">
          <Users size={18} />
          <span>{customers.length} Customers</span>
        </div>
      </div>

      <div className="customers-toolbar">
        <div className="customers-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <button
          className="refresh-button"
          onClick={fetchCustomers}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && <div className="customers-error">{error}</div>}

      <div className="customers-table-container">
        {loading ? (
          <div className="customers-message">Loading customers...</div>
        ) : filteredCustomers.length === 0 ? (
          <div className="customers-message">
            {search ? "No matching customers found." : "No customers found."}
          </div>
        ) : (
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Available Balance</th>
                <th>Reserved Funds</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="customer-name">
                      {customer.fullName}
                    </div>
                    <div className="customer-email">
                      {customer.email}
                    </div>
                  </td>

                  <td>
                    {formatCurrency(customer.virtualAccount?.balance)}
                  </td>

                  <td>
                    {formatCurrency(customer.virtualAccount?.reservedFunds)}
                  </td>

                  <td>
                    {new Date(customer.createdAt).toLocaleDateString("en-IN")}
                  </td>

                  <td>
                    <span
                      className={`customer-status ${
                        customer.status === "ACTIVE"
                          ? "status-active"
                          : "status-suspended"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className={`customer-action ${
                        customer.status === "ACTIVE"
                          ? "suspend-action"
                          : "activate-action"
                      }`}
                      onClick={() => handleStatusChange(customer)}
                      disabled={updatingId === customer.id}
                    >
                      {updatingId === customer.id
                        ? "Updating..."
                        : customer.status === "ACTIVE"
                          ? "Suspend"
                          : "Activate"}
                    </button>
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

export default CustomersPage;
