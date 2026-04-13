/**
 * Проверяет, является ли URL внешним
 * @param {string} url - Проверяемый URL
 * @returns {boolean} - true если URL начинается с http:// или https://
 */
export const isExternalUrl = (url) => {
  if (!url) return false;
  return url.startsWith('http://') || url.startsWith('https://');
};

/**
 * Возвращает атрибуты ссылки для внешних URL
 * @param {string} url - Проверяемый URL
 * @returns {Object} - Объект с атрибутами target и rel
 */
export const getLinkAttributes = (url) => {
  return isExternalUrl(url) ? { target: '_blank', rel: 'nofollow' } : {};
};
