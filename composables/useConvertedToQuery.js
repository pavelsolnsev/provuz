export function useConvertedToQuery(path) {
  let result = '';
  for (const key in path) {
    if (path[key] !== undefined) {
      result += `${key}=${path[key]}&`;
    }
  }

  return result.slice(0, -1);
}
