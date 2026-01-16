import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { firebaseAuth, firebaseDb } from '@/firebase';
import type { UserRole } from '../types';

interface SignUpParams {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: UserRole;
}

export async function signUpWithEmail({ email, password, fullName, phone, role }: SignUpParams) {
  const userCredential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
  const user = userCredential.user;

  await updateProfile(user, {
    displayName: fullName,
  });

  const userDocRef = doc(firebaseDb, 'users', user.uid);
  await setDoc(userDocRef, {
    fullName,
    email,
    phone,
    role,
    createdAt: serverTimestamp(),
    // Mock address for now
    address: {
        street: '123 Test St',
        city: 'Testville',
        zip: '12345',
        coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    profileImageUrl: `https://avatar.vercel.sh/${email}.png`,
  });

  return user;
}

export async function signInWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(firebaseAuth, email, password);
}

export async function signOutUser() {
  return signOut(firebaseAuth);
}
