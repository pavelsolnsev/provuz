import { useEventListener } from '@vueuse/core';
import { onUnmounted } from 'vue';

export default function useSmoothScroll(duration) {
  const scrollHeight = window.scrollY;
  let startTime = Date.now();
  let finished = false;
  let isScrolling = false;
  let scrollTimeout = null;
  const timers = [];

  const scrollWatcher = () => {
    isScrolling = true;
    if (scrollTimeout !== null) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(() => (isScrolling = false), 10);
    timers.push(scrollTimeout);
  };

  useEventListener('scroll', scrollWatcher);

  const step = (currentTime) => {
    if (finished) {
      return;
    }

    if (isScrolling) {
      const timeoutId = setTimeout(() => step(Date.now()), 10);
      timers.push(timeoutId);
      return;
    }

    const timeElapsed = currentTime - startTime;
    const progress = (100 / duration) * timeElapsed;
    let toScrollTo = scrollHeight * (1 - progress / 100);
    window.scrollTo({ left: 0, top: toScrollTo, behavior: 'instant' });

    if (toScrollTo <= 0) {
      finished = true;
      timers.forEach((timer) => clearTimeout(timer));
      timers.length = 0;
      return;
    }

    const timeoutId = setTimeout(() => step(Date.now()), 10);
    timers.push(timeoutId);
  };

  step(Date.now());

  onUnmounted(() => {
    timers.forEach((timer) => clearTimeout(timer));
    timers.length = 0;
  });
}
