export function useConvertedToQueryParams(path) {
  let result = '?';

  for (const key in path) {
    if (path[key] !== undefined && key !== 'page') {
      result += `${key}=${path[key]}&`;
    }
  }

  return result.slice(0, result.length - 1);
}
