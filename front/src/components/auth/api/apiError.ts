export function getApiErrorMessage(error: unknown): string {
  if (typeof error !== "object" || error === null) {
    return "Произошла неизвестная ошибка";
  }

  const err = error as Record<string, unknown>;

  const response = err["response"];
  if (typeof response === "object" && response !== null) {
    const responseObj = response as Record<string, unknown>;

    const data = responseObj["data"];
    if (typeof data === "object" && data !== null) {
      const dataObj = data as Record<string, unknown>;

      const message = dataObj["message"];

      // ✅ Если message строка
      if (typeof message === "string") {
        return message;
      }

      // ✅ Если message массив строк
      if (Array.isArray(message) && message.length > 0) {
        return String(message[0]);
      }
    }
  }

  // fallback axios message
  const message = err["message"];
  if (typeof message === "string") {
    return message;
  }

  return "Произошла неизвестная ошибка";
}
