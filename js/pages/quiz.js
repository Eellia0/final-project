import '../components/header.js';
import { createQuestion, showAnswers } from '../components/question.js';
import { checkAnswer } from '../utils/answer.js';
import { getQuiz } from '../utils/storage.js';

const url = new URL(window.location.href);
const quizId = url.searchParams.get('id');
const section = document.querySelector('.quiz');
const notice = document.querySelector('.notice');
const form = section.querySelector('.quiz__form');
const questionBox = form.querySelector('.quiz__question');
const progress = section.querySelector('.quiz__bar');
const number = section.querySelector('.quiz__number');
const button = form.querySelector('button');
const toast = form.querySelector('.toast');
const feedback = form.querySelector('.quiz__feedback');
const dialog = document.querySelector('.result');
const header = document.querySelector('.header');

let quiz;
let current = Number(url.searchParams.get('question'));
let score = 0;
let answered = false;

function showQuestion() {
  answered = false;
  toast.hidden = true;
  feedback.textContent = '';
  button.textContent = 'Ответить';
  number.textContent = `Вопрос ${current} из ${quiz.questions.length}`;
  progress.value = current;
  questionBox.replaceChildren(createQuestion(quiz.questions[current - 1]));

  url.searchParams.set('question', current);
  history.replaceState({ score }, '', url);
}

function showResult() {
  const total = quiz.questions.length;
  dialog.querySelector('#score').textContent = `Правильных ответов — ${score} из ${total}.`;
  dialog.querySelector('#summary').textContent =
    score === total
      ? 'Вы ответили правильно на все вопросы! 🎉'
      : 'Пройдите квиз ещё раз, чтобы закрепить материал.';
  // Переношу шапку в окно результата, потому что снаружи  ссылка на список квизов не работает.
  dialog.prepend(header);
  dialog.showModal();
}

function submitAnswer(evt) {
  evt.preventDefault();
  if (answered) {
    if (current === quiz.questions.length) {
      showResult();
    } else {
      current++;
      showQuestion();
      questionBox.querySelector('.question__text').focus();
    }
    return;
  }

  const selected = new FormData(form).getAll('question');
  if (selected.length === 0) {
    toast.hidden = false;
    toast.focus();
    return;
  }

  const result = checkAnswer(quiz.questions[current - 1], selected);
  showAnswers(form, result);
  answered = true;
  if (result.isCorrect) {
    score++;
  }
  feedback.textContent = result.isCorrect ? 'Верно!' : 'Ответ неверный.';
  if (!result.isCorrect && result.texts.every((item) => item.isSuccess)) {
    feedback.textContent = 'Выбраны не все правильные варианты.';
  }
  button.textContent = current === quiz.questions.length ? 'Завершить тест' : 'Следующий вопрос';
}

async function startQuiz() {
  try {
    if (quizId) {
      quiz = await getQuiz(quizId);
    }
  } catch {
    notice.querySelector('.title').textContent = 'Квиз недоступен';
    notice.querySelector('.description').textContent =
      'Проверьте доступ к хранилищу браузера и обновите страницу.';
  }

  if (!quiz) {
    notice.hidden = false;
    return;
  }

  if (!Number.isInteger(current) || current < 1 || current > quiz.questions.length) {
    current = 1;
  }
  // Беру счёт на момент открытия вопроса, чтобы после обновления страницы не засчитать ответ дважды.
  if (history.state && current > 1) {
    score = history.state.score;
  }

  document.title = quiz.title;
  section.querySelector('.title').textContent = 'Квиз: ' + quiz.title;
  section.querySelector('.description').textContent = quiz.description || '';
  progress.max = quiz.questions.length;
  showQuestion();
  section.hidden = false;
}

form.addEventListener('submit', submitAnswer);
form.addEventListener('change', () => {
  toast.hidden = true;
});

dialog.addEventListener('close', () => {
  document.body.prepend(header);
});

dialog.querySelector('.modal__actions button').addEventListener('click', () => {
  dialog.close();
  current = 1;
  score = 0;
  showQuestion();
  questionBox.querySelector('.question__text').focus();
});

startQuiz();
