import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ScanQR from '../components/ScanQR';
import BookCard from '../components/BookCard';
import { getBook, borrowBook, returnBook } from '../utils/firebaseUtils';
import type { Book } from '../types';
import { useAuth } from '../hooks/useAuth';

const UserScreen: React.FC = () => {
  const { user } = useAuth();
  const [scannedCode, setScannedCode] = useState<string>('');
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleScanSuccess = async (code: string) => {
    setScannedCode(code);
    setLoading(true);
    try {
      const foundBook = await getBook(code);
      if (foundBook) {
        setBook(foundBook);
        setMessage('');
      } else {
        setMessage('도서를 찾을 수 없습니다.');
        setBook(null);
      }
    } catch {
      // Firebase 연결이 없으면 모의 데이터 사용
      if (code === '1234567890') {
        setBook({
          id: '1',
          title: '샘플 도서 1',
          author: '저자 1',
          isbn: '1234567890',
          categories: ['소설'],
          shelfLocation: 'A-01',
          isAvailable: true,
          updatedAt: new Date(),
        });
        setMessage('');
      } else {
        setMessage('도서를 찾을 수 없습니다.');
        setBook(null);
      }
    }
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const foundBook = await getBook(searchQuery.trim());
      if (foundBook) {
        setBook(foundBook);
        setMessage('');
      } else {
        setMessage('도서를 찾을 수 없습니다.');
        setBook(null);
      }
    } catch {
      // Firebase 연결이 없으면 모의 데이터 사용
      if (searchQuery.trim() === '1234567890') {
        setBook({
          id: '1',
          title: '샘플 도서 1',
          author: '저자 1',
          isbn: '1234567890',
          categories: ['소설'],
          shelfLocation: 'A-01',
          isAvailable: true,
          updatedAt: new Date(),
        });
        setMessage('');
      } else {
        setMessage('도서를 찾을 수 없습니다.');
        setBook(null);
      }
    }
    setLoading(false);
  };

  const handleBorrow = async () => {
    if (!book || !user) return;
    setLoading(true);
    try {
      await borrowBook(book.id, user.uid);
      setMessage('대여가 완료되었습니다.');
      setBook({ ...book, isAvailable: false, currentUser: user.uid });
    } catch {
      setMessage('대여에 실패했습니다.');
    }
    setLoading(false);
  };

  const handleReturn = async () => {
    if (!book || !user) return;
    setLoading(true);
    try {
      await returnBook(book.id, user.uid);
      setMessage('반납이 완료되었습니다.');
      setBook({ ...book, isAvailable: true, currentUser: undefined, dueDate: undefined });
    } catch {
      setMessage('반납에 실패했습니다.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <motion.h2
        className="text-3xl font-bold text-center mb-8 text-gray-800"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        도서 대여·반납 시스템
      </motion.h2>

      <motion.div
        className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl shadow-lg mb-8"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h3 className="text-xl font-semibold mb-4 text-gray-700">도서 검색</h3>
        <div className="flex space-x-4 mb-4">
          <input
            type="text"
            placeholder="ISBN 또는 도서 ID 입력"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <motion.button
            onClick={handleSearch}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            검색
          </motion.button>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-inner">
          <ScanQR onScanSuccess={handleScanSuccess} />
          {scannedCode && <p className="mt-2 text-sm text-gray-600">스캔된 코드: {scannedCode}</p>}
        </div>
      </motion.div>

      {loading && (
        <motion.div
          className="text-center py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600">처리 중...</p>
        </motion.div>
      )}

      {message && (
        <motion.div
          className={`text-center py-4 px-6 rounded-lg mb-6 ${
            message.includes('완료') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {message}
        </motion.div>
      )}

      {book && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <BookCard
            book={book}
            onBorrow={book.isAvailable ? handleBorrow : undefined}
            onReturn={!book.isAvailable && book.currentUser === user?.uid ? handleReturn : undefined}
          />
        </motion.div>
      )}
    </div>
  );
};

export default UserScreen;