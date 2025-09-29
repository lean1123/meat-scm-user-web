export interface User {
  id: string;
  name: string;
  email: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}
