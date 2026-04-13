/**
 @param {string}  inputDate   -> Дата.
 @example '2015-03-31T21:00:00.000000Z'

 @return '31.03.2015'
 */

export function useDate(inputDate) {
  const date = new Date(inputDate);
  const dateRuZone = date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  return dateRuZone;
}
