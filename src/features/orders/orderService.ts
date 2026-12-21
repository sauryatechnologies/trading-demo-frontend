
import api from "../../services/api";

export type OrderSide = "BUY" | "SELL";

export type OrderStatus =
  | "PENDING"
  | "EXECUTED"
  | "CANCELLED"
  | "REJECTED";

export type UserStatus = "ACTIVE" | "SUSPENDED";

export interface OrderCustomer {
  id: string;
  fullName: string;
  email: string;
  status: UserStatus;
}

export interface OrderStock {
  symbol: string;
  companyName: string;
  exchange: "NSE" | "BSE";
}

export interface OrderTrade {
  id: string;
  orderId: string;
  quantity: number;
  executionPrice: string;
  totalAmount: string;
  executedAt: string;
}

export interface Order {
  id: string;
  userId: string;
  stockId: string;
  side: OrderSide;
  status: OrderStatus;
  quantity: number;
  executionPrice: string | null;
  totalAmount: string | null;
  executedAt: string | null;
  createdAt: string;
  updatedAt: string;
  user: OrderCustomer;
  stock: OrderStock;
  trade: OrderTrade | null;
}

export interface OrderPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OrdersResponse {
  orders: Order[];
  pagination: OrderPagination;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface OrderFilters {
  side?: OrderSide;
  status?: OrderStatus;
  page?: number;
  limit?: number;
}

export async function getAllOrders(
  filters: OrderFilters = {}
): Promise<OrdersResponse> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await api.get<ApiResponse<OrdersResponse>>(
    "/admin/orders",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      params: filters,
    }
  );

  return response.data.data;
}
