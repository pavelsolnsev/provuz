export default function useSortArrayByField(array, field) {
  // Проверяем, является ли аргумент массивом
  if (!Array.isArray(array)) {
    return []; // Возвращаем пустой массив, если аргумент не является массивом
  }

  // Создаем копию массива перед сортировкой, чтобы не мутировать оригинал
  return [...array].sort((a, b) => {
    // nulls sort after anything else
    if (a[field] === null) {
      return 1;
    }
    if (b[field] === null) {
      return -1;
    }

    if (a[field] < b[field]) {
      return -1;
    }

    if (a[field] > b[field]) {
      return 1;
    }

    return 0;
  });
}
