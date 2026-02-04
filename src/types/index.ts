export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  description: string;
  origin: string;
  weight: string;
  reward: number;
  amazonUrl?: string;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
}

export interface Traveler {
  id: number;
  name: string;
  rating: number;
  completedTrips: number;
  from: string;
  to: string;
  departureDate: string;
  availableSpace: string;
  specialties: string[];
  pricePerKg: number;
  isVerified: boolean;
  profileImage?: string;
}

export interface DeliveryRequest {
  id: number;
  productId: number;
  travelerId: number;
  customerId: number;
  status: 'pending' | 'accepted' | 'purchased' | 'in_transit' | 'delivered' | 'cancelled';
  requestDate: string;
  deliveryDate?: string;
  serviceFee: number;
  travelerReward: number;
  specialInstructions?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  type: 'customer' | 'traveler' | 'both';
  rating?: number;
  completedTransactions: number;
  isVerified: boolean;
  joinDate: string;
}