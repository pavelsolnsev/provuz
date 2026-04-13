<template>
  <article class="event-card">
    <!-- <header class="event-card__meta">
      <time v-if="date" class="event-card__date" :datetime="date">{{ convertDate.date }}</time>
      <time v-if="convertDate.time" class="event-card__time" :datetime="date">{{ convertDate.time }}</time>
    </header> -->
    <span v-if="facultyName" class="event-card__faculty">{{ facultyName }}</span>

    <div v-if="title" class="event-card__title">{{ title }}</div>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <p v-if="description" class="event-card__description" v-html="description" />
    <div v-if="isOnline" class="event-card__address"><span>Формат:</span> Онлайн</div>
    <div v-else-if="address" class="event-card__address"><span>Адрес:</span> {{ address }}</div>

    <div class="event-card__durations">
      <div v-if="date" class="event-card__duration">
        <div class="event-card__duration-title">Дата:</div>
        <div class="event-card__duration-value">{{ date }}</div>
      </div>
      <div class="event-card__duration">
        <div class="event-card__duration-title">Формат:</div>
        <div class="event-card__duration-value">{{ isOnline ? 'Онлайн' : 'Очно' }}</div>
      </div>
    </div>

    <a v-if="path" :href="path" v-bind="getLinkAttributes(path)" class="event-card__link">
      <AButton variant="n-outline" block @click.stop>Ссылка на мероприятие</AButton>
    </a>
  </article>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import { getLinkAttributes } from '~/composables/useExternalUrl';

defineProps({
  title: {
    type: String,
    default: null
  },
  description: {
    type: String,
    default: null
  },
  address: {
    type: String,
    default: null
  },
  date: {
    type: String,
    default: null
  },
  facultyName: {
    type: String,
    default: null
  },
  path: {
    type: [String, Object],
    default: null
  },
  isOnline: {
    type: Boolean,
    default: false
  }
});
</script>

<style lang="scss">
.event-card {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: to-rem(16);
  border-radius: var(--border-radius-x4);
  box-sizing: border-box;
  border: to-rem(1) solid var(--base-gray-20);
  background-color: var(--base-white);

  @media (min-width: 1024px) {
    padding: to-rem(24);
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    margin-bottom: to-rem(24);
    align-items: center;
  }

  &__title {
    margin-bottom: to-rem(24);
    font-weight: 600;
    font-size: to-rem(18);
    line-height: to-rem(24);
  }

  &__description {
    flex: 1;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-bottom: to-rem(16);
    font-size: to-rem(14);
    line-height: to-rem(22);
  }

  &__address {
    font-size: to-rem(14);
    line-height: to-rem(22);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-bottom: to-rem(24);

    span {
      font-weight: 500;
      //color: var(--base-gray-40);
    }
  }

  &__faculty {
    font-weight: 300;
    font-size: to-rem(12);
    line-height: to-rem(20);
    color: var(--base-gray-60);
    font-style: italic;
    margin-bottom: to-rem(16);

    @media (min-width: 1024px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__date {
    font-weight: 600;
    font-size: to-rem(12);
    line-height: to-rem(16);
    padding: to-rem(8) to-rem(16);
    border-radius: to-rem(100);
    background-color: var(--base-yellow);
    width: fit-content;
    border: to-rem(1) solid var(--base-yellow);
    text-wrap: nowrap;
  }

  &__time {
    font-weight: 600;
    font-size: to-rem(12);
    line-height: 167%;
    padding: to-rem(8) to-rem(16);
    border-radius: to-rem(100);
    width: fit-content;
    border: to-rem(1) solid var(--base-gray-20);
  }

  &__link {
    margin-top: auto;
    display: flex;
  }

  &__durations {
    gap: to-rem(24);
    display: flex;
    margin-bottom: to-rem(24);
  }

  &__duration {
    flex: 1;

    &-title {
      color: var(--base-gray-80);
      margin-bottom: to-rem(4);
      font-size: to-rem(14);
    }

    &-value {
      font-weight: bold;
      color: var(--base-blue);
      font-size: to-rem(14);
    }
  }
}
</style>
