import axios, { AxiosError, type Method } from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export async function apiRequest<TResponse, TBody = unknown>(
  path: string,
  method: Method = "GET",
  body?: TBody,
  token?: string
): Promise<TResponse> {
  try {
    const response = await axios.request<TResponse>({
      baseURL: API_BASE_URL,
      url: path,
      method,
      data: body,
      withCredentials: true,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    return response.data;
  } catch (error) {
    const err = error as AxiosError<{ message?: string } | string>;
    const message =
      (typeof err.response?.data === "string"
        ? err.response?.data
        : (err.response?.data as { message?: string })?.message) ||
      err.message ||
      "Request failed";
    throw new Error(message);
  }
}

export { API_BASE_URL };
