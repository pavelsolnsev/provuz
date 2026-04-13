export function useRemoveDuplicatesByKey(arr, key) {
  return arr.reduce((acc, current) => {
    const isDuplicate = acc.some((item) => item[key] === current[key]);
    if (!isDuplicate) {
      acc.push(current);
    }
    return acc;
  }, []);
}
