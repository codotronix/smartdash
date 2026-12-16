export interface IGlobeStoreMetric {
  label: string;
  value: string;
}

export interface IGlobeStorePoint {
  id: string;
  name: string;
  city: string;
  countryCode: string;
  format: string;
  lat: number;
  lng: number;
  revenue: number;
  orders: number;
  footfall: number;
  topMetrics: IGlobeStoreMetric[];
}

export interface IGlobeStoresResponse {
  dateRange: string;
  stores: IGlobeStorePoint[];
}
