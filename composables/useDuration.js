/**
 @param {number|string}   months   -> Число или строка из числа.
 @example '25' || 25
 @return 2 года 1 месяц
 */

export function useDuration(months) {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  let result = '';
  if (years > 0) {
    result += useDeclineWord(years, ['год', 'года', 'лет']);
  }
  if (remainingMonths > 0) {
    result += (years > 0 ? ' ' : '') + useDeclineWord(remainingMonths, ['месяц', 'месяца', 'месяцев']);
  }

  return result;
}
