import Swiper from 'swiper';
import { Navigation, Pagination, Scrollbar, Autoplay, Mousewheel } from 'swiper/modules';

/**
 * Composable для инициализации и управления Swiper slider
 * Поддерживает как обычные div с классами swiper (SSR), так и web components <swiper-container>
 *
 * @param {Object} options - Конфигурация Swiper
 * @param {number} [options.slidesPerView=1] - Количество видимых слайдов
 * @param {boolean} [options.allowTouchMove=true] - Разрешить touch управление
 * @param {boolean} [options.simulateTouch=true] - Симулировать touch на desktop
 * @param {boolean} [options.mousewheel=false] - Управление колесом мыши
 * @param {boolean} [options.keyboard=false] - Управление клавиатурой
 * @param {Object} [options.scrollbar] - Настройки скроллбара
 * @param {boolean} [options.autoplay] - Автопрокрутка
 * @param {Array} [options.modules] - Дополнительные модули Swiper
 * @param {Function} [options.on.init] - Обработчик события init
 * @param {Function} [options.on.slideChange] - Обработчик события slideChange
 * @param {Function} [options.on.resize] - Обработчик события resize
 * @param {boolean} [options.deferInit=false] - Отложить инициализацию до ручного вызова
 *
 * @returns {Object} Объект с методами и состояниями Swiper
 * @returns {Ref<HTMLElement>} containerRef - Ref на контейнер swiper
 * @returns {Ref<HTMLElement>} scrollbarRef - Ref на скроллбар
 * @returns {Ref<import('swiper').Swiper>} swiper - Экземпляр Swiper
 * @returns {Ref<boolean>} isFirstVisible - Видим ли первый слайд
 * @returns {Ref<boolean>} isLastVisible - Виден ли последний слайд
 * @returns {Ref<boolean>} isInitialized - Инициализирован ли swiper
 * @returns {Function} slideNext - Переход к следующему слайду
 * @returns {Function} slidePrev - Переход к предыдущему слайду
 * @returns {Function} slideTo - Переход к слайду по индексу
 *
 * @example
 * // Использование с обычными div (SSR)
 * const {
 *   containerRef,
 *   swiper,
 *   slideNext,
 *   slidePrev,
 *   isInitialized
 * } = useSwiperBase({
 *   slidesPerView: 1,
 *   allowTouchMove: false,
 *   on: {
 *     slideChange: (swiper) => {
 *       console.log('Slide changed:', swiper.activeIndex);
 *     }
 *   }
 * });
 *
 * @example
 * // Использование с автопрокруткой
 * const { swiper, slideNext } = useSwiperBase({
 *   slidesPerView: 'auto',
 *   spaceBetween: 16,
 *   autoplay: {
 *     delay: 3000,
 *     disableOnInteraction: false
 *   }
 * });
 */
export const useSwiperBase = (options = {}) => {
  const swiperInstance = shallowRef(null);
  const containerRef = ref(null);
  const scrollbarRef = ref(null);

  const isFirstVisible = ref(true);
  const isLastVisible = ref(false);
  const isInitialized = ref(false);
  let isWebComponent = false;

  const updateEdges = (s) => {
    if (!s) return;
    isFirstVisible.value = s.isBeginning;
    isLastVisible.value = s.isEnd;
  };

  const init = () => {
    if (!containerRef.value) {
      return false;
    }

    // Проверяем, является ли это swiper-container веб-компонентом
    isWebComponent = !!containerRef.value.swiper;

    if (isWebComponent) {
      // Используем уже инициализированный swiper из веб-компонента
      const elementSwiper = containerRef.value.swiper;

      // Настраиваем обработчики событий
      elementSwiper.on('init', (s) => {
        isInitialized.value = true;
        updateEdges(s);
        options.on?.init?.(s);
      });

      elementSwiper.on('slideChange', (s) => {
        updateEdges(s);
        options.on?.slideChange?.(s);
      });

      elementSwiper.on('resize', (s) => {
        updateEdges(s);
        options.on?.resize?.(s);
      });

      swiperInstance.value = elementSwiper;
      isInitialized.value = true;
      updateEdges(elementSwiper);

      return true;
    }

    // Обычная инициализация через new Swiper()
    const modules = [Navigation, Pagination, Mousewheel];
    if (options.autoplay) modules.push(Autoplay);
    if (options.scrollbar) modules.push(Scrollbar);
    if (options.modules) modules.push(...options.modules);

    swiperInstance.value = new Swiper(containerRef.value, {
      ...options,
      modules,
      scrollbar: options.scrollbar
        ? {
            el: scrollbarRef.value,
            draggable: true,
            ...options.scrollbar
          }
        : false,
      on: {
        ...options.on,
        init: (s) => {
          isInitialized.value = true;
          updateEdges(s);
          options.on?.init?.(s);
        },
        slideChange: (s) => {
          updateEdges(s);
          options.on?.slideChange?.(s);
        },
        resize: (s) => {
          updateEdges(s);
          options.on?.resize?.(s);
        }
      }
    });
    return true;
  };

  // Отложенная инициализация при монтировании
  onMounted(() => {
    if (options.deferInit) {
      // Не инициализировать сразу, ждать ручного вызова
      return;
    }
    nextTick(() => {
      init();
    });
  });

  onBeforeUnmount(() => {
    swiperInstance.value?.destroy();
  });

  return {
    containerRef,
    scrollbarRef,
    swiper: swiperInstance,
    isFirstVisible,
    isLastVisible,
    isInitialized,
    slideNext: () => swiperInstance.value?.slideNext(),
    slidePrev: () => swiperInstance.value?.slidePrev(),
    slideTo: (index, speed) => swiperInstance.value?.slideTo(index, speed)
  };
};
