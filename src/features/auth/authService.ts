
import api from "../../services/api";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: string;
    fullName: string;
    email: string;
    roleId: string;
  };
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function loginAdmin(
  credentials: LoginRequest
): Promise<LoginResponse> {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/auth/login",
    credentials
  );

  const loginData = response.data.data;

  // Verify that this account has ADMIN access.
  await api.get("/admin/dashboard", {
    headers: {
      Authorization: `Bearer ${loginData.accessToken}`,
    },
  });

  return loginData;
}


export async function logoutAdmin(refreshToken: string): Promise<void> {
  await api.post("/auth/logout", {
    refreshToken,
  });
}
