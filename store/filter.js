export const useFilterStore = defineStore('filter', {
  state: () => ({
    params: {
      level: undefined,
      base: undefined,
      group: undefined,
      spec: undefined,
      form: undefined,
      state: undefined,
      atvuz: undefined,
      mil: undefined,
      host: undefined,
      budget: undefined
    },
    directions: [],
    specialities: [],
    specialitiesItem: null,
    directionItem: null,
    listingMeta: null
  }),

  actions: {
    getDirectionBySlug(slug) {
      return this.directions?.find((direction) => direction.slug === slug) ?? undefined;
    }
  },

  getters: {
    hasQuery: (state) => {
      return !!Object.values(state.params).find((i) => i !== undefined);
    },
    currentQuery: (state) => ({
      level: state.params.level || undefined,
      base: state.params.base || undefined,
      group: state.params.group || undefined,
      spec: state.params.spec || undefined,
      form: state.params.form || undefined,
      budget: state.params.budget || undefined,
      state: state.params.state || undefined,
      atvuz: state.params.atvuz || undefined,
      mil: state.params.mil || undefined,
      host: state.params.host || undefined
    }),
    metaTitles: (state) => [
      state.params.budget ? 'бюджетными местами' : '',
      state.params.mil ? 'военной кафедрой' : '',
      state.params.host ? 'общежитием' : '',
      state.params.atvuz ? 'при вузе' : ''
    ],
    seoTitles: (state) => [
      state.params.budget ? 'бюджетные места' : '',
      state.params.mil ? 'военная кафедра' : '',
      state.params.host ? 'общежитие' : ''
    ],
    seoDescriptopn: (state) => [
      state.params.budget ? 'бюджетными местами' : '',
      state.params.mil ? 'военной кафедрой' : '',
      state.params.host ? 'общежитием' : ''
    ]
  }
});
