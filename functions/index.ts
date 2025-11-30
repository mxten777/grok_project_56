import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

export const checkOverdueBooks = functions.pubsub.schedule('every 24 hours').onRun(async (context) => {
  const db = admin.firestore();
  const now = new Date();

  const overdueBooks = await db.collection('books')
    .where('isAvailable', '==', false)
    .where('dueDate', '<', now)
    .get();

  const promises = overdueBooks.docs.map(async (doc) => {
    const book = doc.data();
    await db.collection('users').doc(book.currentUser).update({ penaltyStatus: 'late' });
    // Send notification
    // await sendNotification(book.currentUser, '연체 알림');
  });

  await Promise.all(promises);
  console.log('Overdue check completed');
});