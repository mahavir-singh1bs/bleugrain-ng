export interface DefaultImage {
  filepath: string;
}

export interface UserSummary {
  userNo?: string;
  firstName?: string;
  lastName?: string;
  defaultImage?: DefaultImage;
}

export interface Role {
  id: number;
  name: string;
  description?: string;
}

export interface Group {
  id?: number;
  name?: string;
  roles?: Role[];
}

export interface User {
  id: number;
  userNo: string;
  username: string;
  firstName: string;
  lastName: string;
  emailAddress: string;
  mobileNo?: string;
  businessCategory?: string;
  defaultImage?: DefaultImage;
  defaultCountry?: { id: number; code: string; name: string };
  defaultLocale?: string;
  defaultLanguage?: string;
  group: Group;
  dateCreated?: string;
}

export interface Category {
  id?: number;
  uniqueId?: string;
  name?: string;
}

export interface Quantity {
  quantity?: number;
  unit?: string;
}

export interface Price {
  price?: number;
  minPrice?: number;
  maxPrice?: number;
}

export interface Product {
  id: number;
  uniqueId: string;
  name: string;
  description?: string;
  quantity?: Quantity;
  latestPrice?: Price;
  owner?: UserSummary;
  createdBy?: UserSummary;
  defaultImage?: DefaultImage;
  category?: Category;
  status?: string;
  dateCreated?: string;
  recent?: boolean;
  totalRating?: number;
}

export interface Order {
  id: number;
  uniqueId: string;
  orderNo?: string;
  orderDate?: string;
  deliveryDate?: string;
  status?: string;
  quantity?: Quantity;
  latestPrice?: Price;
  totalPrice?: number;
  shippingCost?: number;
  product?: Product;
  buyer?: UserSummary;
  seller?: UserSummary;
}

export interface Demand {
  id: number;
  uniqueId: string;
  name: string;
  description?: string;
  quantity?: Quantity;
  latestPrice?: Price;
  owner?: UserSummary;
  createdBy?: UserSummary;
  defaultImage?: DefaultImage;
  category?: Category;
  status?: string;
  dateCreated?: string;
  deliveryDate?: string;
  requestDate?: string;
  deliveryAddress?: { city?: string; country?: { name?: string } };
}

export interface GrainCartItem {
  id: number;
  product?: Product;
  quantity: number;
  defaultImage?: DefaultImage;
}

export interface GrainCart {
  products: Product[];
  items: GrainCartItem[];
  totalItems: number;
}

export interface Wishlist {
  products: Product[];
  demands: Demand[];
  totalItems: number;
}

export interface PagedResponse<T> {
  data: T[];
  recordsTotal: number;
  recordsFiltered?: number;
}

export interface ApiResponse {
  code: 'success' | 'failure' | 'error';
  message: string;
}

export interface FieldError {
  field: string;
  defaultMessage: string;
}

export interface ApiErrorResponse {
  fieldErrors?: FieldError[];
  message?: string;
}

export interface DashboardDetails {
  notes?: any[];
  upcomingEvents?: any[];
  recentActivities?: any[];
  contacts?: any[];
  // Common
  totalProducts?: number;
  totalOrders?: number;
  totalDemands?: number;
  // Admin / executive
  totalAccounts?: number;
  totalCompanies?: number;
  totalFarmers?: number;
  totalBrokers?: number;
  totalRetailers?: number;
  totalAccountsLastWeek?: number;
  totalAccountsLastMonth?: number;
  totalProductsLastWeek?: number;
  totalProductsLastMonth?: number;
  totalOrdersLastWeek?: number;
  totalOrdersLastMonth?: number;
}

export interface Country {
  id: number;
  code: string;
  name: string;
}

export interface State {
  id: number;
  name: string;
  country?: Country;
}

export interface Address {
  id: number;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: State;
  country?: Country;
  postalCode: string;
}

export interface Notification {
  id: number;
  category: string;
  message: string;
  read: boolean;
  dateCreated: string;
}

export interface Bid {
  id: number;
  uniqueId: string;
  amount: number;
  product?: Product;
  bidder?: UserSummary;
  dateCreated: string;
  status: string;
}
