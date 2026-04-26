import { db } from "./firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  FirestoreError,
} from "firebase/firestore";

export interface Company {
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
  createdAt?: ReturnType<typeof serverTimestamp>;
  updatedAt?: ReturnType<typeof serverTimestamp>;
}

export async function saveCompany(data: Company): Promise<{ success: boolean; error?: string }> {
  try {
    const companyData = {
      ...data,
      password: data.password ?? "",
      isActive: data.isActive ?? true,
      isDeleted: data.isDeleted ?? false,
      isApproved: data.isApproved ?? false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await addDoc(collection(db, "customers"), companyData);
    return { success: true };
  } catch (error) {
    const firestoreError = error as FirestoreError;
    console.error("Error saving company:", firestoreError);
    return { success: false, error: firestoreError.message };
  }
}