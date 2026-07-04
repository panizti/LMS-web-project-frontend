export type Role = "user" | "student" | "teacher" | "admin";

export interface User {
  id: string;
  username: string;
  role: Role;
}

export interface TokenResponse {
  access_token: string;
}

export interface RegisterDto {
  username: string;
  password: string;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface ProfileResponse {
  id: string;
  username: string;
  role: Role;
}
