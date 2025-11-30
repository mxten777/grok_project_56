import React from 'react';
import { motion } from 'framer-motion';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
  onBorrow?: () => void;
  onReturn?: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onBorrow, onReturn }) => {
  return (
    <motion.div
      className="bg-white shadow-lg rounded-xl p-6 m-4 hover:shadow-xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {book.coverImageUrl && (
        <motion.img
          src={book.coverImageUrl}
          alt={book.title}
          className="w-full h-48 object-cover rounded-lg mb-4"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        />
      )}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{book.title}</h3>
      <p className="text-gray-600 mb-1">저자: {book.author}</p>
      <p className="text-sm text-gray-500 mb-1">ISBN: {book.isbn}</p>
      <p className="text-sm text-gray-500 mb-1">위치: {book.shelfLocation}</p>
      <div className="flex items-center mb-4">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          book.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {book.isAvailable ? '대여 가능' : '대여 중'}
        </span>
      </div>
      {book.dueDate && (
        <p className="text-sm text-blue-600 mb-4">반납 예정: {book.dueDate.toLocaleDateString()}</p>
      )}
      <div className="flex space-x-2">
        {onBorrow && book.isAvailable && (
          <motion.button
            onClick={onBorrow}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            대여하기
          </motion.button>
        )}
        {onReturn && !book.isAvailable && (
          <motion.button
            onClick={onReturn}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            반납하기
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default BookCard;