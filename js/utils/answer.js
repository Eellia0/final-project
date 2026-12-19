export function checkAnswer(question, answer) {
  const selected = Array.isArray(answer) ? answer.map(String) : [String(answer)];
  const texts = [];
  let isCorrect = true;

  question.options.forEach((option) => {
    const isSelected = selected.includes(String(option.id));

    if (isSelected !== option.correct) {
      isCorrect = false;
    }

    if (isSelected || option.correct) {
      texts.push({
        id: option.id,
        message: option.message,
        isSuccess: option.correct,
      });
    }
  });

  return { isCorrect, texts };
}
