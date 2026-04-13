<template>
  <ACard>
    <div class="spec-card">
      <div class="spec-card__left">
        <div class="spec-card__breadcrumb">
          <span class="spec-card__code">{{ code }}</span> / {{ groupName }}
        </div>

        <h2 class="spec-card__name">{{ name }}</h2>

        <div class="spec-card__description">
          {{ orgCount }} вуз{{ useGetNoun(orgCount, '', 'а', 'ов') }}
          {{ facultyCount ? ` / ${facultyCount} факультет${useGetNoun(facultyCount, '', 'а', 'ов')}` : '' }}
        </div>

        <ul class="spec-card__points">
          <li class="spec-card__point">
            <span class="spec-card__point-title"
              >Бюджет {{ storeIndex.path === 'vuz' ? 'мин. ЕГЭ' : 'ср. атт.' }}:</span
            >
            <span class="spec-card__point-value">
              {{ scoreBudget ? `от ${scoreBudget}` : '-' }}
            </span>
          </li>
          <li class="spec-card__point">
            <span class="spec-card__point-title"
              >Платно {{ storeIndex.path === 'vuz' ? 'мин. ЕГЭ' : 'ср. атт.' }}:</span
            >
            <span class="spec-card__point-value">
              {{ scoreCommercial ? `от ${scoreCommercial}` : '-' }}
            </span>
          </li>
          <li class="spec-card__point">
            <span class="spec-card__point-title">Стоимость / год:</span>
            <span class="spec-card__point-value">{{ useCost(cost) ? `от ${useCost(cost)}` : '-' }}</span>
          </li>
        </ul>
      </div>
      <div class="spec-card__right">
        <div v-if="$slots.actions" class="spec-card__actions">
          <slot name="actions"></slot>
        </div>
        <div v-if="programCount" class="spec-card__triggers">
          <NuxtLink :to="programPath" class="spec-card__link">Программы</NuxtLink>&nbsp;
          <span class="spec-card__count">({{ programCount }})</span>
        </div>
      </div>
    </div>
  </ACard>
</template>

<script setup>
import ACard from '~/components/_ui/a-card.vue';

const storeIndex = useIndexStore();

defineProps({
  data: {
    type: Object,
    default: () => {
      return {};
    }
  },
  code: {
    type: String,
    default: ''
  },
  groupName: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: ''
  },
  scoreBudget: {
    type: [String, Number],
    default: ''
  },
  scoreCommercial: {
    type: [String, Number],
    default: ''
  },
  cost: {
    type: [String, Number],
    default: ''
  },
  programPath: {
    type: [Object, String],
    default: ''
  },
  programCount: {
    type: [String, Number],
    default: ''
  },
  orgCount: {
    type: [String, Number],
    default: ''
  },
  facultyCount: {
    type: [String, Number],
    default: ''
  }
});
</script>

<style lang="scss" scoped>
.spec-card {
  display: flex;
  gap: to-rem(24);
  flex-direction: column;

  @media (min-width: 768px) {
    flex-direction: row;
  }

  &__left {
    flex: 1;
  }

  &__right {
    @media (min-width: 768px) {
      width: to-rem(170);
      display: flex;
      flex-direction: column;
    }
  }

  &__breadcrumb {
    font-style: italic;
    font-size: to-rem(14);
    line-height: 157%;
    color: var(--base-black);
    margin-bottom: to-rem(16);
  }

  &__code {
    font-weight: 500;
    color: var(--base-blue);
  }

  &__name {
    font-weight: 700;
    font-size: to-rem(18);
    line-height: 133%;
    color: var(--base-black);
  }

  &__name {
    margin-bottom: to-rem(16);
  }

  &__description {
    font-size: 14px;
    line-height: 157%;
  }

  &__points {
    display: flex;
    flex-wrap: wrap;
    gap: to-rem(16);
    font-size: to-rem(14);
    margin-top: to-rem(24);

    @media (min-width: 1024px) {
      margin-top: to-rem(32);
      font-size: to-rem(16);
    }
  }

  &__point {
    font-size: to-rem(14);
    flex-basis: calc(100% / 2 - 16px);

    @media (min-width: 768px) {
      flex: 1;
    }

    &-title {
      color: var(--base-gray-80);
      display: block;
      margin-bottom: to-rem(4);
    }

    &-value {
      color: var(--base-black);
      font-weight: 700;
      font-size: to-rem(16);
    }
  }

  &__actions {
    gap: to-rem(8);
    display: flex;
    margin-bottom: to-rem(20);

    @media (min-width: 768px) {
      flex-direction: column;
      flex: 1;
    }
  }

  &__triggers {
    margin-top: auto;
  }

  &__link {
    font-size: to-rem(14);
    line-height: 167%;
    color: var(--base-black);
    text-decoration: underline dashed;
    text-underline-offset: 3px;
  }

  &__count {
    font-size: to-rem(14);
    line-height: 167%;
    color: var(--base-black);
    text-decoration: dashed;
  }
}
</style>
