'use client';
    
import {
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  CollectionReference,
  DocumentReference,
  SetOptions,
  WithFieldValue,
  DocumentData,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Initiates a setDoc operation for a document reference.
 * It now returns a promise that resolves on success or rejects on error.
 */
export function setDocument(docRef: DocumentReference, data: WithFieldValue<DocumentData>, options?: SetOptions): Promise<void> {
  // The promise from setDoc is returned here.
  return setDoc(docRef, data, options || {}).catch(error => {
    // On failure, emit a specific permission error.
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: docRef.path,
        operation: options && 'merge' in options ? 'update' : 'create',
        requestResourceData: data,
      })
    );
    // Re-throw the original error to allow the caller to handle it (e.g., in a try/catch block).
    throw error;
  });
}

/**
 * Initiates an addDoc operation for a collection reference.
 * It now returns a promise that resolves with the DocumentReference on success or rejects on error.
 */
export function addDocument(colRef: CollectionReference, data: WithFieldValue<DocumentData>): Promise<DocumentReference> {
  return addDoc(colRef, data).catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: data,
        })
      );
      throw error;
    });
}

/**
 * Initiates an updateDoc operation for a document reference.
 * It now returns a promise that resolves on success or rejects on error.
 */
export function updateDocument(docRef: DocumentReference, data: Partial<unknown>): Promise<void> {
  return updateDoc(docRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'update',
          requestResourceData: data,
        })
      );
      throw error;
    });
}

/**
 * Initiates a deleteDoc operation for a document reference.
 * It now returns a promise that resolves on success or rejects on error.
 */
export function deleteDocument(docRef: DocumentReference): Promise<void> {
  return deleteDoc(docRef)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        })
      );
      throw error;
    });
}

// Maintaining the old non-blocking functions for backward compatibility if needed,
// but they are now deprecated in favor of the async versions.
/** @deprecated Use `setDocument` instead. */
export const setDocumentNonBlocking = setDocument;
/** @deprecated Use `addDocument` instead. */
export const addDocumentNonBlocking = addDocument;
/** @deprecated Use `updateDocument` instead. */
export const updateDocumentNonBlocking = updateDocument;
/** @deprecated Use `deleteDocument` instead. */
export const deleteDocumentNonBlocking = deleteDocument;
