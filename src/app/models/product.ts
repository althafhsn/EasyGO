// What the API actually sends back for one product
export interface ApiProduct {
  id: number;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  isSeed: boolean;
  createdAtUtc: string;
  updatedAtUtc: string;
}

// What EasyGO's screens need. The service maps ApiProduct into this.
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  inStock: boolean;
  category: string;
}

// What POST and PUT send. The API has no id in the body - it is in the URL.
export interface ProductRequest {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
}

// Every list endpoint on this API is paged and comes back in this envelope
export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface Student {
  id: number;
  fullName: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  expiresAtUtc: string;
  student: Student;
}
