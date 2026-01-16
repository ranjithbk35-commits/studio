export type UserRole = "donor" | "collector";

export interface User {
  uid: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone: string;
  address: {
    street: string;
    city: string;
    zip: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  createdAt: Date;
  profileImageUrl: string;
}

export type DonationStatus = "pending" | "scheduled" | "collected" | "cancelled" | "expired";
export type FoodQuality = "excellent/fresh" | "good" | "average" | "must be consumed soon";
export type FoodType = "cooked meals" | "packaged goods" | "raw ingredients" | "beverages" | "bakery";
export type SourceType = "hotel" | "restaurant" | "household" | "event hall" | "catering service";
export type QuantityUnit = "kg" | "plates" | "servings" | "packets";

export interface Donation {
  donationId: string;
  donorId: string;
  foodType: FoodType;
  quantity: number;
  unit: QuantityUnit;
  quality: FoodQuality;
  sourceType: SourceType;
  pickupAddress: {
    street: string;
    city: string;
    zip: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  preferredTime: Date;
  status: DonationStatus;
  collectorId: string | null;
  createdAt: Date;
  updatedAt: Date;
  images: string[];
  specialInstructions?: string;
}

export type PickupStatus = "accepted" | "enroute" | "arrived" | "collected" | "delivered";

export interface Pickup {
  pickupId: string;
  donationId: string;
  collectorId: string;
  status: PickupStatus;
  locationUpdates: {
    lat: number;
    lng: number;
    timestamp: Date;
  }[];
  startTime: Date;
  completionTime: Date | null;
  notes?: string;
}
