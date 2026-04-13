/**
 * Склонение слов в русском языке
 * @param {number|string} number - Склоняемое число (12 | "12")
 * @param {[string, string, string]} forms - 3 формы: [1, 2-4, 5+] (например, ["год", "года", "лет"])
 * @param {boolean} withNumber - Вернуть с числом (по умолчанию true)
 * @returns {string} - "12 лет" или "лет"
 *
 * @example
 * useDeclineWord(1, ["год", "года", "лет"]) // "1 год"
 * useDeclineWord(2, ["год", "года", "лет"]) // "2 года"
 * useDeclineWord(5, ["год", "года", "лет"]) // "5 лет"
 * useDeclineWord(1, ["%d балл", "%d балла", "%d баллов"]) // "1 балл"
 * useDeclineWord(5, ["вуз", "вуза", "вузов"], false) // "вузов"
 */
export function useDeclineWord(number, forms, withNumber = true) {
  const num = typeof number === 'string' ? parseInt(number, 10) : number;
  const n = Math.abs(num) % 100;
  const n1 = n % 10;

  let formIndex;

  if (n > 10 && n < 20) {
    formIndex = 2; // many
  } else if (n1 > 1 && n1 < 5) {
    formIndex = 1; // few
  } else if (n1 === 1) {
    formIndex = 0; // one
  } else {
    formIndex = 2; // many
  }

  const result = forms[formIndex];

  if (!withNumber) {
    return result;
  }

  // Поддержка плейсхолдера %d
  if (result.includes('%d')) {
    return result.replace('%d', String(num));
  }

  return `${num} ${result}`;
}

/**
 * Склонение с автоматическим добавлением числа (алиас для withNumber=true)
 * @param {number|string} number
 * @param {[string, string, string]} forms
 * @returns {string}
 */
export function decline(number, forms) {
  return useDeclineWord(number, forms, true);
}

/**
 * Склонение без числа (только слово)
 * @param {number|string} number
 * @param {[string, string, string]} forms
 * @returns {string}
 */
export function declineWordOnly(number, forms) {
  return useDeclineWord(number, forms, false);
}
