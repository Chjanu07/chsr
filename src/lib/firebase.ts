import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBmZxBklkE724Jb-RX-5270Fr5lBLYWEIQ",
  authDomain: "chsr-d51d0.firebaseapp.com",
  projectId: "chsr-d51d0",
  storageBucket: "chsr-d51d0.firebasestorage.app",
  messagingSenderId: "898729096268",
  appId: "1:898729096268:web:ba46f8ff7ad8268522f0e9",
  measurementId: "G-4MZ69L2NNF",
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export async function initAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") return null;
  return (await isSupported()) ? getAnalytics(app) : null;
}
