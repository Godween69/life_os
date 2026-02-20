export interface ApiMessageResponse {
  message: string;
}

export interface LoginResponse {
  token: string;
}

export interface ResetPasswordResponse {
  token: string;
  email: string;
}
