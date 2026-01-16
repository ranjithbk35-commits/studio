import type { User, Donation } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const mockUsers: User[] = [
  {
    uid: 'donor123',
    email: 'donor@example.com',
    fullName: 'Jane Doe',
    role: 'donor',
    phone: '123-456-7890',
    address: {
      street: '123 Main St',
      city: 'Anytown',
      zip: '12345',
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    createdAt: new Date(),
    profileImageUrl: PlaceHolderImages.find(p => p.id === 'avatar-donor')?.imageUrl || ''
  },
  {
    uid: 'collector456',
    email: 'collector@example.com',
    fullName: 'John Smith',
    role: 'collector',
    phone: '098-765-4321',
    address: {
      street: '456 Oak Ave',
      city: 'Anytown',
      zip: '12345',
      coordinates: { lat: 34.055, lng: -118.25 }
    },
    createdAt: new Date(),
    profileImageUrl: PlaceHolderImages.find(p => p.id === 'avatar-collector')?.imageUrl || ''
  }
];

export const mockDonations: Donation[] = [
  {
    donationId: 'don1',
    donorId: 'donor123',
    foodType: 'cooked meals',
    quantity: 10,
    unit: 'plates',
    quality: 'good',
    sourceType: 'restaurant',
    pickupAddress: { street: '123 Flavor St', city: 'Foodville', zip: '54321', coordinates: { lat: 34.06, lng: -118.25 } },
    preferredTime: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
    status: 'pending',
    collectorId: null,
    createdAt: new Date(new Date().getTime() - 24 * 60 * 60 * 1000), // 1 day ago
    updatedAt: new Date(),
    images: [PlaceHolderImages.find(p => p.id === 'donation-cooked-meal')?.imageUrl || ''],
    specialInstructions: 'Handle with care, containers are hot.'
  },
  {
    donationId: 'don2',
    donorId: 'donor123',
    foodType: 'packaged goods',
    quantity: 50,
    unit: 'kg',
    quality: 'excellent/fresh',
    sourceType: 'hotel',
    pickupAddress: { street: '456 Grocer Ave', city: 'Foodville', zip: '54321', coordinates: { lat: 34.04, lng: -118.26 } },
    preferredTime: new Date(new Date().getTime() + 4 * 60 * 60 * 1000), // 4 hours from now
    status: 'pending',
    collectorId: null,
    createdAt: new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    updatedAt: new Date(),
    images: [PlaceHolderImages.find(p => p.id === 'donation-packaged-goods')?.imageUrl || ''],
  },
  {
    donationId: 'don3',
    donorId: 'donor123',
    foodType: 'raw ingredients',
    quantity: 25,
    unit: 'kg',
    quality: 'average',
    sourceType: 'household',
    pickupAddress: { street: '789 Garden Way', city: 'Foodville', zip: '54321', coordinates: { lat: 34.07, lng: -118.23 } },
    preferredTime: new Date(new Date().getTime() + 1 * 60 * 60 * 1000), // 1 hour from now
    status: 'scheduled',
    collectorId: 'collector456',
    createdAt: new Date(new Date().getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    updatedAt: new Date(),
    images: [PlaceHolderImages.find(p => p.id === 'donation-raw-ingredients')?.imageUrl || ''],
  },
  {
    donationId: 'don4',
    donorId: 'donor123',
    foodType: 'bakery',
    quantity: 100,
    unit: 'servings',
    quality: 'must be consumed soon',
    sourceType: 'catering service',
    pickupAddress: { street: '101 Pastry Lane', city: 'Foodville', zip: '54321', coordinates: { lat: 34.05, lng: -118.28 } },
    preferredTime: new Date(new Date().getTime() + 30 * 60 * 1000), // 30 mins from now
    status: 'pending',
    collectorId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    images: [],
    specialInstructions: 'Fragile items.',
  },
    {
    donationId: 'don5',
    donorId: 'donor123',
    foodType: 'cooked meals',
    quantity: 15,
    unit: 'plates',
    quality: 'good',
    sourceType: 'restaurant',
    pickupAddress: { street: '234 Eatery Blvd', city: 'Foodville', zip: '54321', coordinates: { lat: 34.045, lng: -118.245 } },
    preferredTime: new Date(new Date().getTime() + 3 * 60 * 60 * 1000), // 3 hours from now
    status: 'collected',
    collectorId: 'collector456',
    createdAt: new Date(new Date().getTime() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    updatedAt: new Date(new Date().getTime() - 24 * 60 * 60 * 1000), // 1 day ago
    images: [PlaceHolderImages.find(p => p.id === 'donation-cooked-meal')?.imageUrl || ''],
  },
];
