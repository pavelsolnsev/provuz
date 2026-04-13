const defaultLendParams = {
  entity_type: 'NotFound',
  entity_id: null,
  term: 'error',
  ymAction: null
};

export const useIndexStore = defineStore('index', {
  state: () => ({
    city: {},
    subject: {},
    path: '',
    navigateItem: '',
    cid: null,
    isOpenLendModal: false,
    landParams: defaultLendParams,
    additionalEgeTitle: null
  }),

  getters: {
    currentRouteName: (state) => (state.path === 'vuz' ? 'Вузы' : state.path === 'ssuz' ? 'Колледжи' : ''),
    currentRouteNameVariant: (state) => (state.path === 'vuz' ? 'Вуза' : state.path === 'ssuz' ? 'Колледжа' : '')
  }
});
