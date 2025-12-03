export interface User {
  id: string;
  name: string;
  email: string;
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

// Facilities
export type FacilityType = "FARM" | "PROCESSOR" | "WAREHOUSE" | "RETAILER";

export interface FacilityAddress {
  fullText: string;
  latitude: number;
  longitude: number;
}

export interface Facility {
  id: string;
  facilityID: string;
  name: string;
  type: FacilityType;
  address: FacilityAddress;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
  updatedAt: string;
}

export interface CreateFacilityRequest {
  facilityID: string;
  name: string;
  type: FacilityType;
  address: FacilityAddress;
}

// Products
export type SourceType = "PORK" | "BEEF";
export type ProductCategory = "RAW_MATERIAL" | "FINISHED_GOOD";

export interface AverageWeight {
  value: number;
  unit: string; // e.g., "kg"
}

export interface Product {
  docType?: "Product";
  sku: string;
  name: string;
  description: string;
  unit: string; // e.g., piece, tray, bag
  averageWeight: AverageWeight;
  sourceType: SourceType;
  category: ProductCategory;
  active: boolean;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  unit: string;
  sourceType: SourceType;
  category: ProductCategory;
  averageWeight: AverageWeight;
}

// Replenishment Requests
export type ReplenishmentStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "FULFILLED"
  | "CANCELLED";

export interface Quantity {
  unit: string; // tray, piece, bag ...
  value: number;
}

export interface ReplenishmentItem {
  sku: string;
  quantity: Quantity;
}

export interface ReplenishmentRequest {
  id: string;
  requestID: string;
  requestingFacilityID: string;
  items: ReplenishmentItem[];
  status: ReplenishmentStatus;
  createdBy: string;
  createdAt: string; // ISO timestamp
}
