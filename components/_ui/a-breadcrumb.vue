<template>
  <div v-if="items?.length" class="a-breadcrumb" :class="classes">
    <template v-if="schema">
      <ol
        class="a-breadcrumb__list"
        itemscope
        itemtype="https://schema.org/BreadcrumbList"
        :class="{
          scroll: !hideScroll,
          wrap: hideScroll
        }"
      >
        <li
          v-if="isUseHome"
          class="a-breadcrumb__item"
          itemprop="itemListElement"
          itemscope
          itemtype="https://schema.org/ListItem"
          :class="hideScroll && 'wrap'"
        >
          <NuxtLink to="/" :prefetch="false" title="На главную" itemprop="item">
            <span class="a-breadcrumb__title" :class="hideScroll && 'wrap'">
              Главная
              <span itemprop="name" class="visually-hidden">Главная</span>
            </span>
          </NuxtLink>
          <meta itemprop="position" :content="1" />
        </li>
        <li
          v-for="(item, index) in items"
          :key="index"
          class="a-breadcrumb__item"
          itemprop="itemListElement"
          itemscope
          itemtype="https://schema.org/ListItem"
          :class="hideScroll && 'wrap'"
        >
          <template v-if="item.path?.length">
            <router-link
              :to="{ path: item.path, query: item.query }"
              itemprop="item"
              class="a-breadcrumb__link"
              :class="hideScroll && 'wrap'"
              :title="item.title"
              ><span class="a-breadcrumb__title" itemprop="name">
                <template v-if="item.icon">
                  <component :is="item.icon" />
                </template>
                <template v-else>
                  {{ item.title }}
                </template>
              </span>
            </router-link>
          </template>
          <template v-else>
            <span class="a-breadcrumb__title" itemprop="name" :title="item.title">{{ item.title }}</span>
          </template>
          <meta itemprop="position" :content="isUseHome ? index + 2 : index + 1" />
        </li>
      </ol>
    </template>
    <template v-else>
      <ol
        class="a-breadcrumb__list"
        :class="{
          scroll: !hideScroll,
          wrap: hideScroll
        }"
      >
        <li v-if="isUseHome" class="a-breadcrumb__item">
          <NuxtLink to="/" :prefetch="false">
            <span class="a-breadcrumb__title"> Главная </span>
          </NuxtLink>
        </li>
        <li v-for="(item, index) in items" :key="index" class="a-breadcrumb__item">
          <template v-if="item.path?.length">
            <router-link
              :to="{ path: item.path, query: item.query }"
              class="a-breadcrumb__link"
              :class="hideScroll && 'wrap'"
              :title="item.title"
              ><span class="a-breadcrumb__title">
                <template v-if="item.icon">
                  <component :is="item.icon" />
                </template>
                <template v-else>
                  {{ item.title }}
                </template>
              </span>
            </router-link>
          </template>
          <template v-else>
            <span class="a-breadcrumb__title" :class="hideScroll && 'wrap'" :title="item.title">{{ item.title }}</span>
          </template>
        </li>
      </ol>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => {
      return [];
    }
  },
  variant: {
    type: String,
    validator(value) {
      return ['primary', 'secondary'].indexOf(value) !== -1;
    },
    default: 'primary'
  },
  isUseHome: {
    type: Boolean,
    default: true
  },
  schema: {
    type: Boolean,
    default: true
  },
  hideScroll: {
    type: Boolean,
    default: false
  }
});

const classes = computed(() => ({
  [`v-${props.variant}`]: true
}));
</script>

<style lang="scss" scoped>
.a-breadcrumb {
  overflow: hidden;

  &__list {
    display: flex;
    list-style-type: none;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    &.scroll {
      overflow: auto;
    }

    &.wrap {
      flex-wrap: wrap;
      white-space: wrap;
    }
  }

  &__item {
    position: relative;
    padding-right: to-rem(20);
    white-space: nowrap;

    &.wrap {
      white-space: normal;
    }

    &::before {
      content: '•';
      position: absolute;
      top: 60%;
      right: 0;
      width: to-rem(20);
      height: to-rem(20);
      text-align: center;
      transform: translateY(-50%);
    }

    &:last-child {
      &::before {
        content: none;
      }
    }
  }

  &__link,
  &__title {
    color: var(--base-white);
    font-size: to-rem(12);
    transition: all 0.25s ease-in-out;

    &.wrap {
      white-space: normal;
    }
  }

  &.v-primary & {
    &__link,
    &__title {
      color: var(--base-gray-80);
    }

    &__item {
      &::before {
        color: var(--base-gray-80);
      }
    }
  }

  &.v-secondary & {
    &__item {
      &::before {
        color: var(--base-white);
      }
    }
  }
}
</style>
