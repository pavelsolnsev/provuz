export const LEVEL_DEFAULT = 'bac,spec';
export const DEFAULT_EGE_SLUG = 'rus';
export const DEFAULT_CATEGORIES = { id: 0, name: 'Все', slug: 'all' };

export const LEVELS = [
  {
    name: 'Высшее образование',
    nameVariant: 'высшего образования',
    slug: ''
  },
  {
    name: 'Магистратура',
    nameVariant: 'магистратуры',
    slug: 'mag'
  },
  {
    name: 'Аспирантура',
    nameVariant: 'аспирантуры',
    slug: 'phd'
  }
];

export const LEVELS_CRUTCH = [
  {
    name: 'Специальности',
    nameVariant: '',
    slug: 'spo'
  },
  {
    name: 'Профессии',
    nameVariant: '',
    slug: 'npo'
  }
];

export const BASES = [
  {
    name: 'После 9 класса',
    nameVariant: '',
    slug: '9'
  },
  {
    name: 'После 11 класса',
    nameVariant: '',
    slug: '11'
  }
];

// Костыль для фильтра, здесь мы не можем использовать уровни для колледжей, необходим костыль в виде base
export const FILTER_LEVELS = [
  {
    name: 'Высшее образование',
    nameVariant: 'высшего образования',
    slug: ''
  },
  {
    name: 'Магистратура',
    nameVariant: 'магистратуры',
    slug: 'mag'
  },
  {
    name: 'Аспирантура',
    nameVariant: 'аспирантуры',
    slug: 'phd'
  }
];

export const FILTER_BASES = [
  {
    name: 'Все программы',
    nameVariant: '',
    slug: ''
  },
  {
    name: 'После 9 класса',
    nameVariant: '',
    slug: '9'
  },
  {
    name: 'После 11 класса',
    nameVariant: '',
    slug: '11'
  }
];

export const FORMS = [
  {
    name: 'Все формы',
    slug: 'default'
  },
  {
    name: 'Очно',
    slug: 'och'
  },
  {
    name: 'Очно-заочно',
    slug: 'oz'
  },
  {
    name: 'Заочно',
    slug: 'zaoch'
  },
  {
    name: 'Дистанционно',
    slug: 'dist'
  }
];

export const ADDITIONALLY = [
  {
    name: 'Государственный',
    slug: 'state'
  },
  {
    name: 'Военная кафедра',
    slug: 'mil'
  },
  {
    name: 'При вузах',
    slug: 'atvuz'
  },
  {
    name: 'Общежитие',
    slug: 'host'
  }
];

export const COLLEGE_BASE = [
  { name: '9 классов', slug: '9' },
  { name: '11 классов', slug: '11' }
];

export const LEVEL_OR_BASE = {
  college: BASES,
  university: LEVELS
};

export const ORGANIZATION_TYPE = [
  { name: 'Колледж', slug: 'college' },
  { name: 'Вуз', slug: 'university' }
];

export const PLANNED_EDUCATION = [
  { name: 'Как можно скорее', slug: 'soon' },
  { name: 'В текущем году', slug: 'cur_year' },
  { name: 'В следующем году', slug: 'next_year' },
  { name: 'Другое', slug: 'other' }
];

export const FILTER_ORDER_ATTRIBUTES = [
  'level',
  'group',
  'spec',
  'base',
  'form',
  'budget',
  'state',
  'mil',
  'atvuz',
  'host',
  'sort'
];

export const EGE_ORDER_ATTRIBUTES = ['math', 'fis', 'him', 'inf', 'biol', 'geo', 'hist', 'obsh', 'lit', 'lang', 'int'];

export const PROF_ATTRIBUTES = ['slug'];

export const REST_ATTRIBUTES = ['advertiser'];

export const METRIC_ATTRIBUTES = ['period', 'isMinSamplingEnabled', 'id', '_ym_debug'];
