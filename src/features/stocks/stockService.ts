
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

export async function getAllStocks(): Promise<Stock[]> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.get<ApiResponse<Stock[]>>(
    "/stocks",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data.data;
}
