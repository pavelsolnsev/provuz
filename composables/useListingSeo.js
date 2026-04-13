import { useIndexStore } from '~/store/index';
import { useFilterStore } from '~/store/filter';
import { useApiStore } from '~/store/api';
import { useDeclineWord } from '~/composables/useDeclineWord';
import useCurrentYear from '~/composables/useCurrentYear';
import { FORMS } from '~/shared/constants';

/**
 * Склонение слова "вуз" / "колледж" (только слово, без числа)
 * @param {number} count - количество
 * @param {string} type - 'university' или 'college'
 * @returns {string} - склонённое слово (без числа)
 */
function declineOrganization(count, type) {
  if (type === 'college') {
    return useDeclineWord(count, ['колледж', 'колледжа', 'колледжей'], false);
  }
  return useDeclineWord(count, ['вуз', 'вуза', 'вузов'], false);
}

/**
 * Склонение прилагательного "государственный" (согласуется с declineOrganization)
 * Для 1, 21, 31... - именительный падеж единственного числа
 * Для 2-4, 22-24... - родительный падеж
 * Для 5-20, 25-30... - родительный падеж множественного числа
 * @param {number} count - количество
 * @returns {string} - склонённое прилагательное (без числа)
 */
function declineStateAdjectiveMixed(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  // 1, 21, 31, 41... - именительный падеж единственного числа
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return 'государственных';
  }
  if (lastDigit === 1) {
    return 'государственный';
  }
  // 2-4, 22-24... - родительный падеж (форма совпадает с множественным)
  // 5-20, 25-30... - родительный падеж множественного числа
  return 'государственных';
}

/**
 * Склонение глагола "найден" (без числа)
 * @param {number} count - количество
 * @returns {string} - найден / найдены / найдено
 */
function declineFound(count) {
  return useDeclineWord(count, ['найден', 'найдены', 'найдено'], false);
}

/**
 * Склонение слова "специальность" в дательном падеже (по X специальност-и/-ям)
 * 1, 21, 31... - специальности (ед.ч.)
 * 2-4, 22-24... - специальностям (мн.ч.)
 * 5-20, 25-30... - специальностям (мн.ч.)
 * @param {number} count - количество
 * @returns {string} - специальности / специальностям
 */
function declineSpecialtyDative(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  // 1, 21, 31, 41... - дательный падеж единственного числа
  if (!(lastTwoDigits >= 11 && lastTwoDigits <= 14) && lastDigit === 1) {
    return 'специальности';
  }
  // 2-4, 5-20, 22-24, 25-30... - дательный падеж множественного числа
  return 'специальностям';
}

/**
 * Склонение слова "программа" в творительном падеже (с [N] программ-ой/-ами)
 * 1, 21, 31... - программой (ед.ч.)
 * 2-4, 22-24... - программами (мн.ч.)
 * 5-20, 25-30... - программами (мн.ч.)
 * @param {number} count - количество
 * @returns {string} - программой / программами
 */
function declineProgramInstrumental(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  // 1, 21, 31, 41... - творительный падеж единственного числа
  if (!(lastTwoDigits >= 11 && lastTwoDigits <= 14) && lastDigit === 1) {
    return 'программой';
  }
  // 2-4, 5-20, 22-24, 25-30... - творительный падеж множественного числа
  return 'программами';
}

/**
 * Склонение словосочетания "образовательная программа" в творительном падеже
 * 1, 21, 31... - образовательной программой (ед.ч.)
 * 2-4, 22-24... - образовательными программами (мн.ч.)
 * 5-20, 25-30... - образовательными программами (мн.ч.)
 * @param {number} count - количество
 * @returns {string} - образовательной программой / образовательными программами
 */
function declineEducationalProgramInstrumental(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  // 1, 21, 31, 41... - творительный падеж единственного числа
  if (!(lastTwoDigits >= 11 && lastTwoDigits <= 14) && lastDigit === 1) {
    return 'образовательной программой';
  }
  // 2-4, 5-20, 22-24, 25-30... - творительный падеж множественного числа
  return 'образовательными программами';
}

/**
 * Склонение слова "государственные" для description (именительный падеж, множественное число)
 * @param {boolean} isState - выбран ли фильтр state
 * @returns {string}
 */
function getStateDescription(isState) {
  if (!isState) return '';
  return 'Государственные ';
}

/**
 * Название направления для title (согласуется с числом)
 * Для 1, 21, 31... - именительный падеж единственного числа
 * Для остальных - родительный падеж множественного числа
 * @param {object} directionItem - объект направления
 * @param {boolean} hasGroup - выбран ли фильтр group
 * @param {number} count - количество для согласования
 * @returns {string}
 */
function getDirectionTitleRoditelny(directionItem, hasGroup, count) {
  if (!hasGroup || !directionItem) return '';

  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  // 1, 21, 31, 41... - именительный падеж единственного числа
  if (!(lastTwoDigits >= 11 && lastTwoDigits <= 14) && lastDigit === 1) {
    // Используем p_imenitelny_singular (именительный падеж ед. ч.)
    return (directionItem.name_variations?.p_imenitelny_singular || directionItem.name || '') + ' ';
  }

  // Для остальных - родительный падеж множественного числа
  return directionItem.name_variations?.p_roditelny_plural + ' ';
}

/**
 * Название направления для seoText (согласуется с числом)
 * Для 1, 21, 31... - именительный падеж единственного числа
 * Для остальных - родительный падеж множественного числа
 * @param {object} directionItem - объект направления
 * @param {boolean} hasGroup - выбран ли фильтр group
 * @param {number} count - количество для согласования
 * @returns {string}
 */
function getDirectionTitleForSeoText(directionItem, hasGroup, count) {
  if (!hasGroup || !directionItem) return '';

  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  // 1, 21, 31, 41... - именительный падеж единственного числа
  if (!(lastTwoDigits >= 11 && lastTwoDigits <= 14) && lastDigit === 1) {
    return (directionItem.name_variations?.p_imenitelny_singular || directionItem.name || '') + ' ';
  }

  // Для остальных - родительный падеж множественного числа
  return directionItem.name_variations?.p_roditelny_plural + ' ';
}

/**
 * Преобразование прилагательного из родительного множественного в родительный единственного
 * Например: "информационных" -> "информационного", "медицинских" -> "медицинского"
 * @param {string} adj - прилагательное в родительном множественного числа
 * @returns {string} - прилагательное в родительном единственного числа
 */
function convertAdjectiveToSingular(adj) {
  if (!adj) return '';

  // Разбиваем по пробелу, чтобы обработать прилагательное отдельно от скобок
  const parts = adj.split(' ');
  const firstPart = parts[0];

  // "ых" -> "ого" (информационных -> информационного)
  if (firstPart.endsWith('ых')) {
    parts[0] = firstPart.slice(0, -2) + 'ого';
  }
  // "их" -> "его" (медицинских -> медицинского)
  else if (firstPart.endsWith('их')) {
    parts[0] = firstPart.slice(0, -2) + 'его';
  }

  return parts.join(' ');
}

/**
 * Название направления для description (именительный падеж, множественное число)
 * @param {object} directionItem - объект направления
 * @param {boolean} hasGroup - выбран ли фильтр group
 * @returns {string}
 */
function getDirectionDescription(directionItem, hasGroup) {
  if (!hasGroup || !directionItem) return '';
  return directionItem.name.toLowerCase() + ' ';
}

/**
 * Уровень образования для title (творительный падеж)
 * @param {string} level - slug уровня
 * @param {string} type - 'university' или 'college'
 * @returns {string}
 */
function getLevelTitle(level, type) {
  if (type === 'college') return '';

  const levelsMap = {
    '': 'высшим образованием',
    'bac,spec': 'высшим образованием',
    'mag': 'магистратурой',
    'phd': 'аспирантурой'
  };

  return levelsMap[level] || 'высшим образованием';
}

/**
 * Уровень образования для description (родительный падеж)
 * @param {string} level - slug уровня
 * @param {string} type - 'university' или 'college'
 * @returns {string}
 */
function getLevelDescription(level, type) {
  if (type === 'college') return '';

  const levelsMap = {
    '': 'высшего образования',
    'bac,spec': 'высшего образования',
    'mag': 'магистратуры',
    'phd': 'аспирантуры'
  };

  return levelsMap[level] || 'высшего образования';
}

/**
 * Расширенный уровень образования для spec (ОКСО)
 * @param {string} level - slug уровня
 * @returns {string}
 */
function getLevelSpecTitle(level) {
  const levelsMap = {
    '': 'бакалавриатом',
    'bac,spec': 'бакалавриатом',
    'mag': 'магистратурой',
    'phd': 'аспирантурой',
    '00.03.00': 'бакалавриатом',
    '00.04.00': 'магистратурой',
    '00.05.00': 'специалитетом',
    '00.06.00': 'аспирантурой'
  };

  return levelsMap[level] || 'бакалавриатом';
}

/**
 * База поступления для title (после 9/11 класса)
 * @param {string} base - slug базы
 * @returns {string}
 */
function getBaseTitle(base) {
  if (!base) return '';

  const basesMap = {
    9: 'после 9 класса',
    11: 'после 11 класса'
  };

  return basesMap[base] || '';
}

/**
 * База поступления для description
 * @param {string} base - slug базы
 * @returns {string}
 */
function getBaseDescription(base) {
  if (!base) return '';

  const basesMap = {
    9: 'после 9 класса',
    11: 'после 11 класса'
  };

  return basesMap[base] || '';
}

/**
 * Город в родительном падеже (для title и description)
 * @param {object} city - объект города
 * @param {object} subject - объект региона
 * @returns {string}
 */
function getCityRoditelny(city, subject) {
  if (city && Object.keys(city).length) {
    return city.name_variations?.p_roditelny || '';
  }
  if (subject && Object.keys(subject).length && subject.slug !== 'moskva' && subject.slug !== 'sankt-peterburg') {
    return subject.name_variations?.p_roditelny || '';
  }
  return 'России';
}

/**
 * Город для seo-text (именительный падеж)
 * @param {object} city - объект города
 * @param {object} subject - объект региона
 * @returns {string}
 */
function getCityNominative(city, subject) {
  if (city && Object.keys(city).length) {
    return city.name || 'России';
  }
  if (subject && Object.keys(subject).length && subject.slug !== 'moskva' && subject.slug !== 'sankt-peterburg') {
    return subject.name || 'России';
  }
  return 'России';
}

/**
 * Город для seo-text (предложный падеж - "в [городе]")
 * @param {object} city - объект города
 * @param {object} subject - объект региона
 * @returns {string}
 */
function getCityPrepositional(city, subject) {
  if (city && Object.keys(city).length) {
    return city.name_variations?.p_predlozhny || 'России';
  }
  if (subject && Object.keys(subject).length && subject.slug !== 'moskva' && subject.slug !== 'sankt-peterburg') {
    return subject.name_variations?.p_predlozhny || 'России';
  }
  return 'России';
}

/**
 * Форма обучения для title (творительный падеж)
 * @param {string} formSlug - slug формы
 * @returns {string}
 */
function getFormTitle(formSlug) {
  if (!formSlug || formSlug === 'default') return '';

  const form = FORMS.find((f) => f.slug === formSlug);
  return form ? ' ' + form.name.toLowerCase() : '';
}

/**
 * Форма обучения для description
 * @param {string} formSlug - slug формы
 * @returns {string}
 */
function getFormDescription(formSlug) {
  if (!formSlug || formSlug === 'default') return '';

  const form = FORMS.find((f) => f.slug === formSlug);
  return form ? ' ' + form.name.toLowerCase() : '';
}

/**
 * Дополнительные параметры для title (бюджет, военная кафедра, общежитие)
 * @param {object} query - текущий query
 * @param {string} type - 'university' или 'college'
 * @returns {string}
 */
function getAdditionalTitle(query, type) {
  const parts = [];

  if (type === 'university') {
    if (query.budget) parts.push('бюджетными местами');
    if (query.mil) parts.push('военной кафедрой');
    if (query.host) parts.push('общежитием');
  } else {
    if (query.host) parts.push('общежитием');
    if (query.budget) parts.push('бюджетными местами');
    if (query.atvuz) parts.push('при вузе');
  }

  if (parts.length === 0) return '';
  if (parts.length === 1) return ', ' + parts[0];
  if (parts.length === 2) return ', ' + parts[0] + ', ' + parts[1];
  return ', ' + parts.slice(0, -1).join(', ') + ', ' + parts[parts.length - 1];
}

/**
 * Дополнительные параметры для description
 * @param {object} query - текущий query
 * @param {string} type - 'university' или 'college'
 * @returns {string}
 */
function getAdditionalDescription(query, type) {
  const parts = [];

  if (type === 'university') {
    if (query.budget) parts.push('бюджетными местами');
    if (query.mil) parts.push('военной кафедрой');
    if (query.host) parts.push('общежитием');
  } else {
    if (query.host) parts.push('общежитием');
    if (query.budget) parts.push('бюджетными местами');
    if (query.atvuz) parts.push('при вузе');
  }

  if (parts.length === 0) return '';
  if (parts.length === 1) return ' с ' + parts[0];
  if (parts.length === 2) return ' с ' + parts[0] + ', ' + parts[1];
  return ' с ' + parts.slice(0, -1).join(', ') + ', ' + parts[parts.length - 1];
}

/**
 * Специальность для title
 * @param {object} specItem - объект специальности
 * @returns {string}
 */
function getSpecTitle(specItem) {
  if (!specItem) return '';
  return ` «${specItem.name}»`;
}

/**
 * Форматирование числа с пробеллами (1 000 000)
 * @param {number} num
 * @returns {string}
 */
function formatNumber(num) {
  if (num === null || num === undefined || num === '') return '';
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Форматирование цены
 * @param {number} num
 * @returns {string}
 */
function formatPrice(num) {
  if (num === null || num === undefined || num === '') return '';
  return formatNumber(num) + ' ₽';
}

/**
 * Основная функция для генерации SEO-данных для листингов
 * Тип организации определяется автоматически по storeIndex.path
 */
export function useListingSeo() {
  const storeIndex = useIndexStore();
  const storeFilter = useFilterStore();
  const storeApi = useApiStore();

  const route = useRoute();
  const query = computed(() => route.query);

  // Определяем тип организации
  const isUniversity = computed(() => storeIndex.path === 'vuz');
  const orgType = computed(() => (isUniversity.value ? 'university' : 'college'));

  const hasAnyFilter = computed(() => {
    const q = query.value;
    if (isUniversity.value) {
      return !!(q.level || q.group || q.spec || q.form || q.budget || q.state || q.mil || q.host);
    }
    return !!(q.group || q.spec || q.base || q.form || q.budget || q.state || q.atvuz || q.host);
  });

  const isSpecMode = computed(() => !!query.value.spec);

  const directionItem = computed(() => {
    if (query.value.group && storeFilter.directions?.length) {
      return storeFilter.getDirectionBySlug(query.value.group);
    }
    return null;
  });

  const specItem = computed(() => {
    if (query.value.spec && storeFilter.specialitiesItem) {
      return storeFilter.specialitiesItem;
    }
    return null;
  });

  const meta = computed(() => storeApi.listingMeta || {});

  // Title
  const title = computed(() => {
    const total = meta.value.total || 0;
    const isState = !!query.value.state;
    const directionStr = isSpecMode.value
      ? ''
      : getDirectionTitleRoditelny(directionItem.value, !!query.value.group, total);
    const orgDeclined = declineOrganization(total, orgType.value);
    const stateAdj = isState ? declineStateAdjectiveMixed(total) + ' ' : '';
    const cityStr = getCityRoditelny(storeIndex.city, storeIndex.subject);
    const formStr = getFormTitle(query.value.form);
    const year = useCurrentYear();

    if (isUniversity.value) {
      const levelStr = isSpecMode.value
        ? getLevelSpecTitle(query.value.level)
        : getLevelTitle(query.value.level, 'university');
      const specStr = isSpecMode.value ? getSpecTitle(specItem.value) : '';
      const additionalStr = getAdditionalTitle(query.value, 'university');

      if (isSpecMode.value) {
        return (
          `${total} ${stateAdj}${directionStr}${orgDeclined} ${cityStr} ` +
          `с ${levelStr}${specStr}${additionalStr}${formStr}`
        );
      }

      let result =
        `${total} ${stateAdj}${directionStr}${orgDeclined} ${cityStr} ` + `с ${levelStr}${additionalStr}${formStr}`;

      if (!hasAnyFilter.value) {
        result += ` – список ${year}`;
      }

      return result;
    }

    // College
    const baseStr = getBaseTitle(query.value.base);
    const additionalParts = [];

    if (query.value.host) additionalParts.push('общежитием');
    if (query.value.budget) additionalParts.push('бюджетными местами');

    const atVuzStr = query.value.atvuz ? 'при вузе' : '';

    const additionalStr = additionalParts.length ? ' с ' + additionalParts.join(', ') : '';
    const additionalStrFull =
      additionalStr +
      (additionalStr && atVuzStr ? ', ' : '') +
      (atVuzStr && additionalStr ? atVuzStr : atVuzStr ? ' ' + atVuzStr : '');

    if (isSpecMode.value) {
      const specName = specItem.value?.name || '';
      const specStr = specName ? ' «' + specName + '»' : '';
      const baseFull = baseStr ? ' ' + baseStr : '';
      return (
        `${total} ${stateAdj}${directionStr}${orgDeclined} ${cityStr} ` +
        `со специальностью${specStr}${baseFull}${additionalStrFull}${formStr}`
      );
    }

    const baseFull = baseStr ? ' ' + baseStr : '';
    let result = `${total} ${stateAdj}${directionStr}${orgDeclined} ${cityStr}${baseFull}`;
    result += `${additionalStrFull}${formStr}`;

    if (!hasAnyFilter.value) {
      result += ` – список ${year}`;
    }

    return result;
  });

  // Description для meta-тегов (не отображается визуально в компоненте Seo)
  const metaDescription = computed(() => {
    const stateStr = getStateDescription(!!query.value.state);
    const directionStr = getDirectionDescription(directionItem.value, !!query.value.group);
    const cityStr = getCityRoditelny(storeIndex.city, storeIndex.subject);
    const totalPrograms = meta.value.total_programs || 0;
    const year = useCurrentYear();

    const programsStr = useDeclineWord(totalPrograms, [
      'образовательную программу',
      'образовательные программы',
      'образовательных программ'
    ]);

    if (isUniversity.value) {
      const typeStr = 'вузы ';
      const queryWithoutBudget = { ...query.value, budget: undefined };
      const additionalStr = getAdditionalDescription(queryWithoutBudget, 'university');
      const levelStr = getLevelDescription(query.value.level, 'university');

      if (isSpecMode.value) {
        const specName = specItem.value?.name || '';
        const specStr = specName ? ' «' + specName + '»' : '';
        const additionalStrFull = getAdditionalDescription(query.value, 'university');
        return (
          `${stateStr}${typeStr}${cityStr}${additionalStrFull} предлагают ${programsStr} ` +
          `${levelStr}${specStr} в ${year} году. ` +
          `Сравните проходные баллы, вступительные экзамены, конкурс и стоимость обучения. ` +
          `Выберете лучший вуз ${cityStr} для поступления.`
        );
      }

      const budgetStr = query.value.budget ? ' с бюджетными местами' : '';
      const formDesc = getFormDescription(query.value.form);
      return (
        `${stateStr}${directionStr}${typeStr}${cityStr}${additionalStr} предлагают ${programsStr} ` +
        `${levelStr} в ${year} году${budgetStr}${formDesc}. ` +
        `Сравните проходные баллы, вступительные экзамены, конкурс и стоимость обучения. ` +
        `Выберете лучший вуз ${cityStr} для поступления.`
      );
    }

    // College
    const typeStr = 'Колледжи ';
    const additionalParts = [];
    if (query.value.host) additionalParts.push('с общежитием');
    if (query.value.budget) additionalParts.push('с бюджетными местами');
    if (query.value.atvuz) additionalParts.push('при вузе');

    const additionalStr = additionalParts.length ? ' ' + additionalParts.join(', ') : '';
    const baseStr = getBaseDescription(query.value.base);

    if (isSpecMode.value) {
      const specName = specItem.value?.name || '';
      const specStr = specName ? ' «' + specName + '»' : '';
      const baseFull = baseStr ? ' ' + baseStr : '';
      return (
        `${stateStr}${typeStr}${cityStr}${additionalStr} ` +
        `со специальностью${specStr} предлагают ${programsStr}${baseFull} в ${year} году. ` +
        `Узнайте вступительные экзамены и стоимость обучения. ` +
        `Выберите лучший колледж ${cityStr} для поступления.`
      );
    }

    const baseFull = baseStr ? ' ' + baseStr : '';
    return (
      `${stateStr}${directionStr}${typeStr}${cityStr}${additionalStr} ` +
      `предлагают ${programsStr}${baseFull} в ${year} году. ` +
      `Узнайте вступительные экзамены и стоимость обучения. ` +
      `Выберите лучший колледж ${cityStr} для поступления.`
    );
  });

  // SEO text
  const seoText = computed(() => {
    const cityNominative = getCityNominative(storeIndex.city, storeIndex.subject);
    const cityRoditelny = getCityRoditelny(storeIndex.city, storeIndex.subject);
    const cityPrepositional = getCityPrepositional(storeIndex.city, storeIndex.subject);
    const total = meta.value.total || 0;
    const isState = !!query.value.state;
    const foundDeclined = declineFound(total);
    const directionStr = getDirectionTitleForSeoText(directionItem.value, !!query.value.group, total);
    const orgDeclined = declineOrganization(total, orgType.value);
    const stateAdj = isState ? declineStateAdjectiveMixed(total) + ' ' : '';
    const totalPrograms = meta.value.total_programs || 0;
    const formStr = getFormDescription(query.value.form);
    const totalSpecs = meta.value.unique_okso || 0;
    const year = useCurrentYear();

    // Статистика
    const budgetPlaces = meta.value.programs_budget_places_sum;
    const commercialPlaces = meta.value.programs_commercial_places_sum;
    const minBudgetScore = meta.value.programs_min_budget_score;
    const minCommercialScore = meta.value.programs_min_commercial_score;
    const minCost = meta.value.programs_min_cost;

    // Общие вычисления
    const hasCity = !!(storeIndex.city && Object.keys(storeIndex.city).length);
    const isMoscowOrSpb = storeIndex.subject?.slug === 'moskva' || storeIndex.subject?.slug === 'sankt-peterburg';
    const cityPrefix = hasCity || isMoscowOrSpb ? 'в г. ' : 'в ';
    const stateFull = !!query.value.state ? 'государственные ' : '';
    const directionFull = getDirectionDescription(directionItem.value, !!query.value.group);

    // Статистика (только если значения есть)
    const statsLines = [];
    if (budgetPlaces) statsLines.push(`Бюджетных мест всего: ${formatNumber(budgetPlaces)}`);
    if (commercialPlaces) statsLines.push(`Платных мест всего: ${formatNumber(commercialPlaces)}`);

    if (isUniversity.value) {
      if (minBudgetScore) statsLines.push(`Минимальный проходной балл на бюджет: ${minBudgetScore}`);
      if (minCommercialScore) statsLines.push(`Минимальный проходной балл платно: ${minCommercialScore}`);
    } else {
      if (minBudgetScore) statsLines.push(`Минимальный средний балл аттестата на бюджет: ${minBudgetScore}`);
      if (minCommercialScore) statsLines.push(`Минимальный средний балл аттестата платно: ${minCommercialScore}`);
    }

    if (minCost) statsLines.push(`Стоимость обучения: от ${formatPrice(minCost)}`);

    let firstPart = '';
    let secondPart = '';
    let thirdPart = '';
    let fourthPart = '';

    if (isUniversity.value) {
      const queryWithoutBudget = { ...query.value, budget: undefined };
      const additionalStr = getAdditionalDescription(queryWithoutBudget, 'university');
      const levelTitle = getLevelDescription(query.value.level, 'university');
      const levelFull = getLevelTitle(query.value.level, 'university');

      firstPart =
        `Согласно нашим данным ${cityPrefix}${cityNominative} ${foundDeclined} ` +
        `${total} ${stateAdj}${directionStr}${orgDeclined}`.trim() +
        `${additionalStr} c ${totalPrograms} ${declineProgramInstrumental(totalPrograms)} обучения${formStr}`;
      if (totalSpecs > 0) {
        firstPart += ` по ${totalSpecs} ${declineSpecialtyDative(totalSpecs)} ${levelTitle}:`;
      } else {
        firstPart += ` ${levelTitle}:`;
      }

      secondPart =
        `В демо-каталоге показан пример списка, ` +
        `который содержит все ${stateFull}${directionFull}вузы ${cityRoditelny} ` +
        `с ${levelFull}${additionalStr}${formStr} в ${year} году. ` +
        `Вы можете подобрать направление и специальность обучения, ` +
        `узнать проходные баллы, а также количество бюджетных и платных мест.`;

      thirdPart =
        `Все вузы ${cityRoditelny}, представленные на нашем сайте, ` +
        `были проверены на наличие государственной лицензии ` +
        `и государственной аккредитации.`;

      const directionName = directionItem.value?.name_variations?.p_roditelny || 'вуза';
      fourthPart =
        `Если вы затрудняетесь с выбором ${directionName} в ${cityPrepositional} – ` +
        `обратитесь к нашим специалистам по поступлению. ` +
        `Они подберут учебное заведение, специальность и образовательный профиль ` +
        `исходя из ваших пожеланий, результатов ЕГЭ ` +
        `и будущей востребованности на рынке труда.`;

      if (isSpecMode.value) {
        const specName = specItem.value?.name || '';
        const specStr = specName ? ' «' + specName + '»' : '';
        const additionalStrSpec = getAdditionalDescription(query.value, 'university');

        firstPart =
          `Согласно нашим данным ${cityPrefix}${cityNominative} ${foundDeclined} ${total} ${stateAdj}${orgDeclined}` +
          `${additionalStrSpec} c ${totalPrograms} ` +
          `${declineEducationalProgramInstrumental(totalPrograms)} ${levelTitle}${specStr}${formStr}:`;

        secondPart =
          `В демо-каталоге показан пример списка, ` +
          `который содержит все ${stateFull}вузы ${cityRoditelny} ` +
          `с ${levelFull}${specStr}${additionalStrSpec}${formStr} в ${year} году. ` +
          `Вы можете подобрать направление и специальность обучения, ` +
          `узнать проходные баллы, а также количество бюджетных и платных мест.`;

        const specFull = specName ? '«' + specName + '»' : '';
        fourthPart =
          `Если вы затрудняетесь с выбором вуза в ${cityPrepositional} ` +
          `со специальностью ${specFull} – ` +
          `обратитесь к нашим специалистам по поступлению. ` +
          `Они подберут учебное заведение, специальность и образовательный профиль ` +
          `исходя из ваших пожеланий, результатов ЕГЭ ` +
          `и будущей востребованности на рынке труда.`;
      }
    } else {
      // College
      const additionalParts = [];
      if (query.value.host) additionalParts.push('общежитием');
      if (query.value.budget) additionalParts.push('бюджетными местами');

      const atVuzStr = query.value.atvuz ? 'при вузе' : '';

      const additionalStr = additionalParts.length ? ' с ' + additionalParts.join(', ') : '';
      const additionalStrFull =
        additionalStr +
        (additionalStr && atVuzStr ? ', ' : '') +
        (atVuzStr && additionalStr ? atVuzStr : atVuzStr ? ' ' + atVuzStr : '');

      const baseStr = getBaseDescription(query.value.base);
      const baseFull = baseStr ? ' ' + baseStr : '';

      const additionalPartsWithPreposition = [];
      if (query.value.budget) additionalPartsWithPreposition.push('бюджетными местами');
      if (query.value.host) additionalPartsWithPreposition.push('общежитием');
      if (query.value.atvuz) additionalPartsWithPreposition.push('при вузе');

      const additionalFull = additionalPartsWithPreposition.length
        ? ' с ' + additionalPartsWithPreposition.join(', ')
        : '';

      firstPart =
        `Согласно нашим данным ` +
        `${cityPrefix}${cityNominative} ${foundDeclined} ${total} ${stateAdj}${directionStr}${orgDeclined}`.trim() +
        `${baseFull}${additionalStrFull} с ${totalPrograms} ${declineProgramInstrumental(totalPrograms)} обучения`;
      if (totalSpecs > 0) {
        firstPart += `${formStr} по ${totalSpecs} ${declineSpecialtyDative(totalSpecs)}:`;
      } else {
        firstPart += `${formStr}:`;
      }

      secondPart =
        `В демо-каталоге показан пример списка, ` +
        `который содержит все ${stateFull}${directionFull}колледжи ${cityRoditelny}` +
        `${additionalFull}${baseFull}${formStr} в ${year} году. ` +
        `Вы можете подобрать направление и специальность обучения, ` +
        `узнать средний балл аттестата, а также количество бюджетных и платных мест.`;

      thirdPart =
        `Все колледжи ${cityRoditelny}, представленные на нашем сайте, ` +
        `были проверены на наличие государственной лицензии ` +
        `и государственной аккредитации.`;

      const directionPlural = directionItem.value?.name_variations?.p_roditelny_plural || '';
      const directionSingular = convertAdjectiveToSingular(directionPlural.toLowerCase().trim());
      const directionText = directionSingular ? `${directionSingular} колледжа` : 'колледжа';
      fourthPart =
        `Если вы затрудняетесь с выбором ${directionText} в ${cityPrepositional} – ` +
        `обратитесь к нашим специалистам по поступлению. ` +
        `Они подберут учебное заведение и образовательную программу ` +
        `исходя из ваших пожеланий, среднему баллу аттестата ` +
        `и будущей востребованности на рынке труда.`;

      if (isSpecMode.value) {
        const specName = specItem.value?.name || '';
        const specStr = specName ? ' «' + specName + '»' : '';
        const baseFullSpec = baseStr ? ' ' + baseStr : '';

        firstPart =
          `Согласно нашим данным ${cityPrefix}${cityNominative} ${foundDeclined} ${total} ${stateAdj}${orgDeclined}` +
          `${baseFullSpec}${additionalStrFull} с ${totalPrograms} ` +
          `${declineEducationalProgramInstrumental(totalPrograms)}${formStr} по специальности${specStr}:`;

        secondPart =
          `В демо-каталоге показан пример списка, ` +
          `который содержит все ${stateFull}колледжи ${cityRoditelny}` +
          ` со специальностью${specStr}${baseFullSpec}${additionalFull}${formStr} в ${year} году. ` +
          `Вы можете подобрать направление и специальность обучения, ` +
          `узнать средний балл аттестата, а также количество бюджетных и платных мест.`;

        const specFull = specName ? '«' + specName + '»' : '';
        fourthPart =
          `Если вы затрудняетесь с выбором колледжа в ${cityPrepositional} ` +
          `со специальностью ${specFull} – ` +
          `обратитесь к нашим специалистам по поступлению. ` +
          `Они подберут учебное заведение и образовательную программу ` +
          `исходя из ваших пожеланий, среднему баллу аттестата ` +
          `и будущей востребованности на рынке труда.`;
      }
    }

    return {
      firstPart,
      statsLines,
      secondPart,
      thirdPart,
      fourthPart
    };
  });

  return {
    title,
    metaDescription,
    seoText,
    meta
  };
}

// Алиасы для обратной совместимости
export const useListingSeoVuz = useListingSeo;
export const useListingSeoCollege = useListingSeo;
