
import api from "../../services/api";

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  status: "ACTIVE" | "SUSPENDED";
  createdAt: string;
  virtualAccount: {
    balance: string;
    reservedFunds: string;
  } | null;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function getAllCustomers(): Promise<Customer[]> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.get<ApiResponse<Customer[]>>(
    "/admin/customers",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}

export async function updateCustomerStatus(
  customerId: string,
  status: "ACTIVE" | "SUSPENDED"
): Promise<Customer> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.patch<ApiResponse<Customer>>(
    `/admin/customers/${customerId}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}
