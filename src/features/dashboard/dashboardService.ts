import api from "../../services/api";

export interface DashboardStats {
  totalCustomers: number;
  activeCustomers: number;
  activeStocks: number;
  executedOrders: number;
  totalTradingVolume: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.get<ApiResponse<DashboardStats>>(
    "/admin/dashboard",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}