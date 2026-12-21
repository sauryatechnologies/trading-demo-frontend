
import api from "../../services/api";

export type Exchange = "NSE" | "BSE";

export interface Stock {
  id: string;
  symbol: string;
  companyName: string;
  exchange: Exchange;
  sector: string | null;
  currentPrice: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface CreateStockRequest {
  symbol: string;
  companyName: string;
  exchange: Exchange;
  sector?: string | null;
  currentPrice: number;
}

export type UpdateStockRequest = Partial<CreateStockRequest>;

// Get stocks by active/inactive status
export async function getAllStocks(
  isActive?: boolean
): Promise<Stock[]> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.get<ApiResponse<Stock[]>>(
    "/stocks",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params:
        isActive === undefined ? {} : { isActive },
    }
  );

  return response.data.data;
}

// Create stock
export async function createStock(
  stockData: CreateStockRequest
): Promise<Stock> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.post<ApiResponse<Stock>>(
    "/stocks",
    stockData,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}

// Update stock
export async function updateStock(
  stockId: string,
  stockData: UpdateStockRequest
): Promise<Stock> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.patch<ApiResponse<Stock>>(
    `/stocks/${stockId}`,
    stockData,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}

// Deactivate stock
export async function deactivateStock(
  stockId: string
): Promise<void> {
  const accessToken = localStorage.getItem("accessToken");

  await api.delete(`/stocks/${stockId}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

// Reactivate stock
export async function reactivateStock(
  stockId: string
): Promise<Stock> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.patch<ApiResponse<Stock>>(
    `/stocks/${stockId}/reactivate`,
    {},
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}
