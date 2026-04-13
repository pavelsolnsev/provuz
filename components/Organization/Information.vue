<!-- eslint-disable vue/no-v-html -->
<template>
  <section v-if="injectData?.about" class="org-info">
    <ATitle v-if="false" tag="h3" class="org-info__title"></ATitle>

    <div
      ref="textBlock"
      class="org-info__description"
      :class="{ 'view-text': isViewAllText }"
      v-html="injectData?.about"
    />

    <button v-if="isTextOverflowing && !isViewAllText" class="org-info__btn" @click="isViewAllText = true">
      Развернуть <IconArrowDown />
    </button>
    <button v-if="isViewAllText" class="org-info__btn" @click="isViewAllText = false">
      Свернуть <IconArrowDown class="org-info__icon" />
    </button>
  </section>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { useApiStore } from '~/store/api';
import IconArrowDown from '~/components/_icons/IconArrowDown.vue';

const props = defineProps({
  isFaculty: {
    type: Boolean,
    default: false
  }
});

const storeApi = useApiStore();

const injectData = !props.isFaculty ? storeApi.organizationData : storeApi.facultyData;

const isViewAllText = ref(false);
const isTextOverflowing = ref(false);
const textBlock = ref(null);

onMounted(async () => {
  if (injectData?.about) {
    await nextTick();

    const lineHeight = parseFloat(getComputedStyle(textBlock.value).lineHeight || '0');
    const maxLines = 3;
    const maxHeight = lineHeight * maxLines;

    if (textBlock.value.scrollHeight > maxHeight + 1) {
      isTextOverflowing.value = true;
    }
  }
});
</script>

<style lang="scss">
.org-info {
  margin-bottom: to-rem(40);

  &__title {
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      margin-bottom: to-rem(32);
    }
  }

  &__description {
    font-size: to-rem(16);
    line-height: to-rem(24);
    margin-bottom: to-rem(16);
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;

    @media (min-width: 768px) {
      font-size: to-rem(18);
      line-height: to-rem(26);
    }

    &.view-text {
      overflow: visible;
      display: block;
      -webkit-line-clamp: unset;
    }

    h3,
    p {
      margin-bottom: 1em;
    }

    h3 {
      font-size: to-rem(18);
    }

    p {
      font-size: to-rem(14);
    }
  }

  &__btn {
    display: flex;
    align-items: center;
    gap: to-rem(5);
    font-size: to-rem(14);
    line-height: to-rem(24);
    font-weight: 500;
    color: var(--base-blue);
    background-color: inherit;
    border: none;
    cursor: pointer;

    &:hover {
      color: var(--base-blue-hover);
    }
  }

  &__icon {
    transform: rotate(180deg);
  }
}
</style>
