import { db } from '../firebase';
import { collection, doc, getDoc, updateDoc, deleteDoc, addDoc } from 'firebase/firestore';
import type { Book, Loan, User, Settings } from '../types';

// Books
export const getBook = async (bookId: string): Promise<Book | null> => {
  const docRef = doc(db, 'books', bookId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Book;
  }
  return null;
};

export const addBook = async (book: Omit<Book, 'id'>): Promise<string> => {
  const docRef = await addDoc(collection(db, 'books'), book);
  return docRef.id;
};

export const updateBook = async (bookId: string, updates: Partial<Book>): Promise<void> => {
  const docRef = doc(db, 'books', bookId);
  await updateDoc(docRef, { ...updates, updatedAt: new Date() });
};

export const deleteBook = async (bookId: string): Promise<void> => {
  await deleteDoc(doc(db, 'books', bookId));
};

// Loans
export const addLoan = async (loan: Omit<Loan, 'id'>): Promise<string> => {
  const docRef = await addDoc(collection(db, 'loans'), loan);
  return docRef.id;
};

// Users
export const getUser = async (userId: string): Promise<User | null> => {
  const docRef = doc(db, 'users', userId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as User;
  }
  return null;
};

export const updateUser = async (userId: string, updates: Partial<User>): Promise<void> => {
  const docRef = doc(db, 'users', userId);
  await updateDoc(docRef, updates);
};

// Settings
export const getSettings = async (): Promise<Settings> => {
  const docRef = doc(db, 'settings', 'config');
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as Settings;
  }
  // Default settings
  return { loanDays: 14, lateFeePerDay: 100, autoReturnMinutes: 30 };
};

// Borrow book
export const borrowBook = async (bookId: string, userId: string): Promise<void> => {
  const book = await getBook(bookId);
  if (!book || !book.isAvailable) throw new Error('Book not available');

  const settings = await getSettings();
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + settings.loanDays);

  await updateBook(bookId, { isAvailable: false, currentUser: userId, dueDate });
  await addLoan({ bookId, userId, action: 'borrow', timestamp: new Date(), dueDate });

  const user = await getUser(userId);
  if (user) {
    await updateUser(userId, { borrowedCount: user.borrowedCount + 1, lastBorrowedBook: bookId });
  }
};

// Return book
export const returnBook = async (bookId: string, userId: string): Promise<void> => {
  const book = await getBook(bookId);
  if (!book || book.currentUser !== userId) throw new Error('Invalid return');

  await updateBook(bookId, { isAvailable: true, currentUser: undefined, dueDate: undefined });
  await addLoan({ bookId, userId, action: 'return', timestamp: new Date() });
};