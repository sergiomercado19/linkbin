// API Types
//
// Shapes of the data returned by the backend API.

export interface Link {
  url: string;
  title: string;
  description: string;
  domain: string;
  img: string;
}

export interface Board {
  title: string;
  owner: string;
  links: Link[];
  createdAt: number;
  lastModified: number;
}

export interface BoardWithId extends Board {
  id: string;
}

export interface UserCredentials {
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  userId: string;
}

export interface ApiErrors {
  errors: string[];
}

export type ApiResponse<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; data: ApiErrors };
