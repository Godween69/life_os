export const passwordValidation = {
  required: "Пароль обязателен",
  pattern: {
    value: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,}$/,
    message:
      "Минимум 6 символов, 1 заглавная латинская буква и 1 цифра. Только латиница.",
  },
};
