export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  iconName: string;
  priceMin: number;
  priceMax: number;
}

export interface Symptom {
  id: string;
  name: string;
  description: string;
  matchingServiceId: string;
  iconName: string;
}

export interface Review {
  id: string;
  author: string;
  carModel: string;
  rating: number;
  text: string;
  date: string;
}

export interface BookingState {
  name: string;
  phone: string;
  carBrand: string;
  carModel: string;
  serviceId: string;
  date: string;
  time: string;
  notes: string;
}
