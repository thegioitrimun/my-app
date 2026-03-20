export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  fullName?: string;
}

export interface User {
  id: string;
  email: string;
  fullName?: string | null;
  createdAt?: string;
}
