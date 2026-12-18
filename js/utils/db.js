import { openDB } from 'idb';

export function openQuizDb() {
  return openDB('quizzes-db', 1, {
    upgrade(db) {
      db.createObjectStore('quizzes', { keyPath: 'id' });
    },
  });
}
