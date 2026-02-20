type AxiosLikeError = {
  response?: {
    data?: unknown;
    status?: number;
  };
  message?: string;
  isAxiosError?: boolean;
};

export function isAxiosError(error: unknown): error is AxiosLikeError {
  return (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  );
}
