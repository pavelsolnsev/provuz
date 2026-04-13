<template>
  <form class="profile-card">
    <ATitle tag="h2" class="profile-card__title">{{ title }}</ATitle>
    <p v-if="description" class="profile-card__description">{{ description }}</p>

    <slot />

    <div class="profile-card__actions">
      <div class="profile-card__actions-left">
        <AButton
          :label="isSaved ? 'Сохранено' : 'Сохранить'"
          :disabled="disabledSave"
          class="profile-card__button"
          @click="emit('save')"
        >
          <template #append-icon>
            <transition mode="in-out">
              <IconDone v-if="isSaved" />
            </transition>
          </template>
        </AButton>
        <AButton label="Отменить" variant="tertiary" class="profile-card__button" @click="emit('cancel')" />
      </div>

      <AButton
        label="Смотреть результаты"
        variant="quaternary"
        class="profile-card__button"
        :disabled="!path || disabledPath"
        @click="handleGoToResults"
      />
    </div>
  </form>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import IconDone from '~/components/_icons/IconDone.vue';

const emit = defineEmits(['save', 'cancel']);
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: null
  },
  disabledSave: {
    type: Boolean,
    default: false
  },
  isSaved: {
    type: Boolean,
    default: false
  },
  path: {
    type: [String, Object],
    default: null
  },
  disabledPath: {
    type: Boolean,
    default: false
  }
});

const handleGoToResults = () => {
  if (props.path && !props.disabledPath) {
    navigateTo(props.path);
  }
};
</script>

<style lang="scss">
.profile-card {
  padding: to-rem(16);
  background-color: var(--base-gray-10);
  border-radius: var(--border-radius-x4);

  @media (min-width: 768px) {
    padding: to-rem(20);
  }

  &__title,
  &__description {
    margin-bottom: to-rem(24);
  }

  &__description {
    font-size: to-rem(12);
    line-height: to-rem(20);
    color: var(--base-gray-80);

    @media (min-width: 768px) {
      font-size: to-rem(14);
      line-height: to-rem(22);
    }
  }

  &__actions {
    display: flex;
    flex-direction: column;
    margin-top: to-rem(24);
    gap: to-rem(10);

    @media (min-width: 768px) {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }

    &-left {
      display: flex;
      flex-direction: column;
      gap: to-rem(10);

      @media (min-width: 768px) {
        flex-direction: row;
      }
    }
  }

  &__button {
    width: 100%;

    @media (min-width: 768px) {
      width: to-rem(200);
    }

    &.disabled {
      background-color: var(--base-gray-20);

      &:hover {
        background-color: var(--base-gray-20);
      }
    }
  }
}
</style>
