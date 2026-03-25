import { AxiosError } from "axios";

export function handleAxiosError(error: unknown) {
  if (error instanceof AxiosError) {
    return {
      status: error.response?.status || 500,
      message:
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Request failed",
      errors: error.response?.data?.errors || {},
    };
  }

  return {
    status: 500,
    message: "Something went wrong. Please try again!",
    errors: {},
  };
}
