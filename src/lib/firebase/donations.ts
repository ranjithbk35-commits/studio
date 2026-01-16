import {
  collection,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { firebaseDb } from '@/firebase';
import type { DonationFormValues } from '@/components/donor/new-donation-dialog';
import type { User } from '../types';

const donationsCollection = collection(firebaseDb, 'donations');

export async function addDonation(
  donorId: string,
  donorAddress: User['address'],
  data: DonationFormValues,
) {
  return addDoc(donationsCollection, {
    donorId,
    foodType: data.foodType,
    quantity: data.quantity,
    unit: data.unit,
    quality: data.quality,
    sourceType: data.sourceType,
    pickupAddress: {
      ...donorAddress, // Assume same as donor for now
      street: data.pickupAddress, // But allow override
    },
    preferredTime: new Date(data.preferredTime),
    status: 'pending',
    collectorId: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    images: [], // Image handling not implemented
    specialInstructions: data.specialInstructions || '',
  });
}

export async function updateDonation(
  donationId: string,
  data: DonationFormValues,
) {
  const donationDoc = doc(firebaseDb, 'donations', donationId);
  return updateDoc(donationDoc, {
    foodType: data.foodType,
    quantity: data.quantity,
    unit: data.unit,
    quality: data.quality,
    sourceType: data.sourceType,
    'pickupAddress.street': data.pickupAddress,
    preferredTime: new Date(data.preferredTime),
    specialInstructions: data.specialInstructions || '',
    updatedAt: serverTimestamp(),
  });
}

export async function cancelDonation(donationId: string) {
  const donationDoc = doc(firebaseDb, 'donations', donationId);
  return updateDoc(donationDoc, {
    status: 'cancelled',
    updatedAt: serverTimestamp(),
  });
}

export async function acceptDonation(donationId: string, collectorId: string) {
    const donationDoc = doc(firebaseDb, 'donations', donationId);
    return updateDoc(donationDoc, {
        status: 'scheduled',
        collectorId: collectorId,
        updatedAt: serverTimestamp(),
    });
}
