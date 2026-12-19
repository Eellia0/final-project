export function createQuestion(question) {
  const template = document.querySelector(`#${question.type}-question-template`);
  const item = template.content.cloneNode(true);
  const options = item.querySelector('.question__options');
  const optionTemplate = document.querySelector(
    question.type === 'single' ? '#option-template' : '#checkbox-option-template',
  );

  item.querySelector('.question__text').textContent = question.text;

  question.options.forEach((option) => {
    const row = optionTemplate.content.cloneNode(true);
    row.querySelector('.option__input').value = option.id;
    row.querySelector('.option__text').textContent = option.text;
    options.append(row);
  });

  return item;
}

export function showAnswers(form, result) {
  const rows = form.querySelectorAll('.option');

  rows.forEach((row) => {
    const input = row.querySelector('.option__input');
    const text = result.texts.find((item) => item.id === Number(input.value));
    input.disabled = true;

    if (!text) {
      row.classList.add('option_muted');
      return;
    }

    row.classList.add(text.isSuccess ? 'option_correct' : 'option_wrong');
    const message = row.querySelector('.option__message');
    let status = 'Ваш ответ неверный.';
    if (text.isSuccess) {
      status = input.checked ? 'Ваш ответ верный.' : 'Пропущен верный вариант.';
    }
    input.setAttribute('aria-description', status);
    message.textContent = text.message;
    message.hidden = false;
  });
}
