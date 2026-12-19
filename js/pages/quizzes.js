import '../components/header.js';
import { getAllQuizzes } from '../utils/storage.js';

// Импорт ниже закоментировал, потому что кнопки удаления тоже отключены.
/*
import { deleteQuiz, clearAllQuizzes } from '../utils/storage.js';
*/

const content = document.querySelector('.catalog__content');
const empty = document.querySelector('.catalog__empty');
const list = content.querySelector('.catalog__list');
const cardTemplate = document.querySelector('#card-template');

function getQuestionCount(count) {
  const lastDigit = count % 10;
  const lastTwo = count % 100;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return count + ' вопросов';
  }
  if (lastDigit === 1) {
    return count + ' вопрос';
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return count + ' вопроса';
  }
  return count + ' вопросов';
}

function createCard(quiz) {
  const card = cardTemplate.content.cloneNode(true);
  const link = card.querySelector('.card__link');

  card.querySelector('.card__title').textContent = quiz.title;
  card.querySelector('.card__description').textContent = quiz.description || 'Без описания';
  card.querySelector('.card__count').textContent = getQuestionCount(quiz.questions.length);
  link.href = `./quiz.html?id=${quiz.id}&question=1`;
  link.setAttribute('aria-label', `Пройти квиз «${quiz.title}»`);

  // В обработчике ниже заново вывожу список, потому что после удаления он может оказаться пустым.
  /*
  const deleteButton = card.querySelector('.card__delete');
  deleteButton.setAttribute('aria-label', `Удалить квиз «${quiz.title}»`);
  deleteButton.addEventListener('click', async () => {
    if (!window.confirm(`Удалить квиз «${quiz.title}»?`)) {
      return;
    }

    try {
      await deleteQuiz(quiz.id);
      await showQuizzes();
    } catch {
      window.alert('Не удалось удалить квиз.');
    }
  });
  */

  return card;
}

async function showQuizzes() {
  let quizzes;
  try {
    quizzes = await getAllQuizzes();
  } catch {
    content.hidden = true;
    empty.hidden = false;
    empty.querySelector('.title').textContent = 'Не удалось открыть список';
    empty.querySelector('.description').textContent =
      'Проверьте доступ к хранилищу браузера и обновите страницу.';
    return;
  }

  list.replaceChildren();
  quizzes.forEach((quiz) => list.append(createCard(quiz)));
  content.hidden = quizzes.length === 0;
  empty.hidden = quizzes.length > 0;
}

// В обработчике «Очистить список» ниже спрашиваю подтверждение, потому что удалятся все квизы.
/*
const clearButton = content.querySelector('.catalog__clear');
clearButton.addEventListener('click', async () => {
  if (!window.confirm('Удалить все сохранённые квизы? Отменить это действие нельзя.')) {
    return;
  }

  try {
    await clearAllQuizzes();
    await showQuizzes();
  } catch {
    window.alert('Не удалось очистить список квизов.');
  }
});
*/

window.addEventListener('pageshow', showQuizzes);
