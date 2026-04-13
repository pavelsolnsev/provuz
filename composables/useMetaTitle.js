export function useMetaTitle(arr) {
  let result = '';
  arr
    .filter((item) => item.length)
    .forEach((item, index, array) => {
      if (item.length > 0) {
        if (index < array.length - 1) {
          result += `${item}, `;
        } else {
          result += item;
        }
      }
    });
  return result;
}
