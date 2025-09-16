export interface User {
  id: string;
  email: string;
  phone: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginData {
  phone: string;
  name: string;
  email: string;
}

export interface VerifyOTPData {
  phone: string;
  otp: string;
}
