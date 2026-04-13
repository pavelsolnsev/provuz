export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    modalParams: null,
    isOpenModal: false,
    modalSource: null,
    hideRedirectToProfile: false
  }),

  getters: {
    isAuth: (s) => !!s.user
  }
});
