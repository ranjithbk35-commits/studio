import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  TwitterAuthProvider,
  signInWithPopup,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { firebaseAuth, firebaseDb } from '@/firebase';
import type { UserRole } from '../types';

interface SignUpParams {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: UserRole;
}

const ensureUserProfile = async (user: FirebaseUser) => {
    const userDocRef = doc(firebaseDb, 'users', user.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
        await setDoc(userDocRef, {
            fullName: user.displayName || "New User",
            email: user.email,
            phone: user.phoneNumber || "",
            role: 'donor', // Default role for social sign-ups
            createdAt: serverTimestamp(),
            // Mock address for now
            address: {
                street: '123 Test St',
                city: 'Testville',
                zip: '12345',
                coordinates: { lat: 34.0522, lng: -118.2437 }
            },
            profileImageUrl: user.photoURL || `https://avatar.vercel.sh/${user.email}.png`,
        });
    }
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

export async function signInWithGoogle() {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(firebaseAuth, provider);
    await ensureUserProfile(result.user);
    return result;
}

export async function signInWithTwitter() {
    const provider = new TwitterAuthProvider();
    const result = await signInWithPopup(firebaseAuth, provider);
    await ensureUserProfile(result.user);
    return result;
}
