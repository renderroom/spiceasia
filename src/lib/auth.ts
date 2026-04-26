import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  where,
  FirestoreError,
} from "firebase/firestore";
import CryptoJS from "crypto-js";

export interface Customer {
  id: string;
  companyName?: string;
  registrationNo?: string;
  businessType?: string;
  contactPerson?: string;
  designation?: string;
  phone?: string;
  email?: string;
  billingAddress?: string;
  shippingAddress?: string;
  password?: string;
  isActive?: boolean;
  isDeleted?: boolean;
  isApproved?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const STORAGE_KEY = "spiceasia_customer";

export function decryptPassword(encryptedPassword: string): string {
  const key = process.env.NEXT_PUBLIC_ENCRYPTION_KEY;
  if (!key) {
    throw new Error("Encryption key not configured");
  }
  const bytes = CryptoJS.AES.decrypt(encryptedPassword, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

export function setStoredCustomer(customer: Customer): void {
  const customerData = { ...customer };
  delete (customerData as Record<string, unknown>).password;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customerData));
}

export function getStoredCustomer(): Customer | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as Customer;
  } catch {
    return null;
  }
}

export function logoutCustomer(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export async function loginCustomer(
  email: string,
  password: string
): Promise<{ success: boolean; customer?: Customer; error?: string }> {
  try {
    const normalizedEmail = email.trim().toLowerCase();
    
    const customersRef = collection(db, "customers");
    const q = query(customersRef, where("email", "==", normalizedEmail));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return { 
        success: false, 
        error: "Invalid credentials. Please check your email and password." 
      };
    }

    const doc = querySnapshot.docs[0];
    const data = doc.data();

    const storedPassword = data.password || "";
    
    if (!storedPassword) {
      return { 
        success: false, 
        error: "Invalid credentials. Please check your email and password." 
      };
    }

    let decryptedPassword = "";
    try {
      decryptedPassword = decryptPassword(storedPassword);
    } catch (e) {
      console.error("Decryption error:", e);
      return { 
        success: false, 
        error: "Invalid credentials. Please check your email and password." 
      };
    }

    if (decryptedPassword !== password) {
      return { 
        success: false, 
        error: "Invalid credentials. Please check your email and password." 
      };
    }

    if (!data.isApproved) {
      return { 
        success: false, 
        error: "Your account is not yet approved. Please contact support." 
      };
    }

    if (!data.isActive) {
      return { 
        success: false, 
        error: "Your account has been deactivated. Please contact support." 
      };
    }

    const customer: Customer = {
      id: doc.id,
      companyName: data.companyName,
      registrationNo: data.registrationNo,
      businessType: data.businessType,
      contactPerson: data.contactPerson,
      designation: data.designation,
      phone: data.phone,
      email: data.email,
      billingAddress: data.billingAddress,
      shippingAddress: data.shippingAddress,
      isActive: data.isActive,
      isDeleted: data.isDeleted,
      isApproved: data.isApproved,
      createdAt: data.createdAt?.toDate?.()?.toISOString() || undefined,
      updatedAt: data.updatedAt?.toDate?.()?.toISOString() || undefined,
    };

    setStoredCustomer(customer);
    return { success: true, customer };

  } catch (error) {
    const firestoreError = error as FirestoreError;
    console.error("Login error:", firestoreError);
    return { 
      success: false, 
      error: "An error occurred during login. Please try again." 
    };
  }
}