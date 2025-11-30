import React, { useState } from 'react';
import { motion } from 'framer-motion';
import UserScreen from './screens/UserScreen';
import AdminScreen from './screens/AdminScreen';
import { useAuth } from './hooks/useAuth';

const App: React.FC = () => {
  const { loading } = useAuth();
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mb-4"></div>
        <p className="text-xl text-gray-600">로딩 중...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.h1
              className="text-2xl font-bold"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              📚 도서 대여·반납 시스템
            </motion.h1>
            <nav className="flex space-x-2">
              <motion.button
                onClick={() => setActiveTab('user')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === 'user'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'bg-blue-500 hover:bg-blue-400 text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                이용자 화면
              </motion.button>
              <motion.button
                onClick={() => setActiveTab('admin')}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === 'admin'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'bg-blue-500 hover:bg-blue-400 text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                사서 화면
              </motion.button>
            </nav>
          </div>
        </div>
      </header>
      <main className="py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'user' ? <UserScreen /> : <AdminScreen />}
        </motion.div>
      </main>
    </div>
  );
};

export default App;
