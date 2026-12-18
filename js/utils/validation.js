import { z } from 'zod';

const text = z.string('Нужна строка.').trim().min(1, 'Заполните текст.');
const id = z.number('Укажите числовой id.').int('Укажите целое число.');

function hasUniqueIds(items) {
  const ids = [];
  for (const item of items) {
    if (ids.includes(item.id)) {
      return false;
    }
    ids.push(item.id);
  }
  return true;
}

const optionSchema = z.object(
  {
    id,
    text,
    correct: z.boolean('Укажите true или false без кавычек.'),
    message: text,
  },
  'Ожидается объект с вариантом ответа.',
);

const questionSchema = z
  .object(
    {
      id,
      text,
      type: z.enum(['single', 'multiple'], 'Укажите "single" или "multiple".'),
      options: z
        .array(optionSchema, 'Нужен массив вариантов ответа.')
        .min(2, 'Добавьте хотя бы два варианта ответа.')
        .refine(hasUniqueIds, 'У каждого варианта должен быть свой id.'),
    },
    'Ожидается объект с вопросом.',
  )
  .refine((question) => {
    const correct = question.options.filter((option) => option.correct);
    return question.type === 'single' ? correct.length === 1 : correct.length > 0;
  }, 'Для single нужен один правильный ответ, для multiple — хотя бы один.');

const quizSchema = z.object(
  {
    title: text,
    description: z.string('Описание должно быть строкой.').trim().optional(),
    questions: z
      .array(questionSchema, 'Нужен массив вопросов.')
      .min(1, 'Добавьте хотя бы один вопрос.')
      .refine(hasUniqueIds, 'У каждого вопроса должен быть свой id.'),
  },
  'Квиз должен быть объектом с полями title и questions.',
);

function formatIssue(issue) {
  const path = issue.path;
  let place = '';
  if (typeof path[1] === 'number') {
    place = `Вопрос №${path[1] + 1}. `;
  }
  if (typeof path[3] === 'number') {
    place += `Вариант №${path[3] + 1}. `;
  }

  const field = path[path.length - 1];
  if (typeof field === 'string') {
    place += `Поле «${field}». `;
  }
  return place + issue.message;
}

export function validateQuizJson(jsonString) {
  if (!jsonString.trim()) {
    return { isValid: false, error: 'Вставьте JSON с вопросами и вариантами ответов.' };
  }

  let data;
  try {
    data = JSON.parse(jsonString);
  } catch {
    return {
      isValid: false,
      error: 'Не удалось прочитать JSON. Проверьте двойные кавычки, запятые и скобки.',
    };
  }

  const result = quizSchema.safeParse(data);
  if (!result.success) {
    return { isValid: false, error: formatIssue(result.error.issues[0]) };
  }
  return { isValid: true, data: result.data };
}
