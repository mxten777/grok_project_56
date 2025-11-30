export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  categories: string[];
  shelfLocation: string;
  coverImageUrl?: string;
  isAvailable: boolean;
  currentUser?: string;
  dueDate?: Date;
  updatedAt: Date;
}

export interface Loan {
  id: string;
  bookId: string;
  userId: string;
  action: 'borrow' | 'return' | 'autoReturn';
  timestamp: Date;
  dueDate?: Date;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  borrowedCount: number;
  lastBorrowedBook?: string;
  penaltyStatus: 'none' | 'late';
}

export interface Settings {
  loanDays: number;
  lateFeePerDay: number;
  autoReturnMinutes: number;
}