export function getApiErrorMessage(error: unknown): string {
  if (typeof error !== "object" || error === null) {
    return "Произошла неизвестная ошибка";
  }

  const err = error as Record<string, unknown>;

  // response
  const response = err["response"];
  if (typeof response === "object" && response !== null) {
    const responseObj = response as Record<string, unknown>;

    const data = responseObj["data"];
    if (typeof data === "object" && data !== null) {
      const dataObj = data as Record<string, unknown>;

      const message = dataObj["message"];
      if (typeof message === "string") {
        return message;
      }
    }
  }

  // fallback message
  const message = err["message"];
  if (typeof message === "string") {
    return message;
  }

  return "Произошла неизвестная ошибка";
}
