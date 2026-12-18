import '../components/header.js';
import { saveQuiz } from '../utils/storage.js';
import { validateQuizJson } from '../utils/validation.js';

const form = document.querySelector('.generator__form');
const input = form.elements.data;
const submitButton = form.querySelector('button');
const errorDialog = document.querySelector('.toast');

function showError(title, message) {
  errorDialog.querySelector('.modal__title').textContent = title;
  errorDialog.querySelector('.modal__text').textContent = message;
  errorDialog.showModal();
}

errorDialog.addEventListener('close', () => input.focus());
input.addEventListener('input', () => input.removeAttribute('aria-invalid'));

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const result = validateQuizJson(input.value);

  if (!result.isValid) {
    input.setAttribute('aria-invalid', 'true');
    showError('Проверьте JSON', result.error);
    return;
  }

  submitButton.disabled = true;
  try {
    await saveQuiz(result.data);
    window.location.href = './quizzes.html';
  } catch {
    showError(
      'Квиз не сохранён',
      'Проверьте, разрешено ли браузеру хранить данные сайта, и попробуйте ещё раз.',
    );
  } finally {
    submitButton.disabled = false;
  }
});
