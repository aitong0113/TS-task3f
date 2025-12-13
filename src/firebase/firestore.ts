import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
  type DocumentData,
  type QueryConstraint,
} from 'firebase/firestore'
import { db } from './config'

// Generic CRUD operations
export const firestoreService = {
  // Get all documents from a collection
  async getAll<T>(collectionName: string, ...queryConstraints: QueryConstraint[]): Promise<T[]> {
    const q = query(collection(db, collectionName), ...queryConstraints)
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as T)
  },

  // Get a single document by ID
  async getById<T>(collectionName: string, id: string): Promise<T | null> {
    const docRef = doc(db, collectionName, id)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as T
    }
    return null
  },

  // Add a new document
  async add<T extends DocumentData>(collectionName: string, data: T): Promise<string> {
    const docRef = await addDoc(collection(db, collectionName), data)
    return docRef.id
  },

  // Update a document
  async update<T extends DocumentData>(
    collectionName: string,
    id: string,
    data: Partial<T>,
  ): Promise<void> {
    const docRef = doc(db, collectionName, id)
    await updateDoc(docRef, data)
  },

  // Delete a document
  async delete(collectionName: string, id: string): Promise<void> {
    const docRef = doc(db, collectionName, id)
    await deleteDoc(docRef)
  },
}

export { where }
