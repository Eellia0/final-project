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

// Я реализовал удаление квизов, но в ТЗ его нет, поэтому оставил этот код в комментариях.
// Ниже закомментирована функция удаления одного квиза по id.
/*
export async function deleteQuiz(id) {
  const db = await openQuizDb();
  return db.delete('quizzes', id);
}
*/

// Ниже закомментирована функция удаления всех квизов из IndexedDB.
/*
export async function clearAllQuizzes() {
  const db = await openQuizDb();
  return db.clear('quizzes');
}
*/
