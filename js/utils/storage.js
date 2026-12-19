import { nanoid } from 'nanoid';
import { openQuizDb } from './db.js';

export async function saveQuiz(quizData) {
  const db = await openQuizDb();
  return db.add('quizzes', { ...quizData, id: nanoid(), createdAt: Date.now() });
}

export async function getQuiz(id) {
  const db = await openQuizDb();
  return db.get('quizzes', id);
}

export async function getAllQuizzes() {
  const db = await openQuizDb();
  const quizzes = await db.getAll('quizzes');
  return quizzes.sort((a, b) => b.createdAt - a.createdAt);
}

// Я сделал удаление квизов, но закомментировал обе функции ниже, потому что в ТЗ этого нет.
// Первая удаляет один квиз по id.
/*
export async function deleteQuiz(id) {
  const db = await openQuizDb();
  return db.delete('quizzes', id);
}
*/

// Вторая очищает  весь список квизов в IndexedDB.
/*
export async function clearAllQuizzes() {
  const db = await openQuizDb();
  return db.clear('quizzes');
}
*/
