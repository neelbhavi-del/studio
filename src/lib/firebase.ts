// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import type { Enquiry } from "@/types";

// Your web app's Firebase configuration
// IMPORTANT: Replace with your own Firebase configuration
// You can get this from the Firebase console for your project.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

const ENQUIRIES_COLLECTION = 'enquiries';

// Function to add an enquiry to Firestore
export async function addEnquiry(enquiry: Omit<Enquiry, 'id'>) {
  try {
    // Ensure all fields are defined to prevent Firestore errors
    const sanitizedEnquiry = {
      name: enquiry.name || '',
      email: enquiry.email || '',
      phone: enquiry.phone || '',
      destination: enquiry.destination || '',
      dates: enquiry.dates || '',
      message: enquiry.message || '',
      date: enquiry.date || new Date().toISOString(),
      status: enquiry.status || 'new',
    };
    const docRef = await addDoc(collection(db, ENQUIRIES_COLLECTION), sanitizedEnquiry);
    return docRef.id;
  } catch (e) {
    console.error("Error adding document: ", e);
    throw new Error("Could not add enquiry to database.");
  }
}

// Function to get all enquiries from Firestore
export async function getEnquiries(): Promise<Enquiry[]> {
  try {
    const querySnapshot = await getDocs(collection(db, ENQUIRIES_COLLECTION));
    const enquiries = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Enquiry));
    return enquiries;
  } catch (e) {
    console.error("Error getting documents: ", e);
    // In a real app, you'd want more robust error handling.
    // For now, return an empty array if there's an error.
    return [];
  }
}
