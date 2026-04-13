<template>
  <footer class="footer">
    <div class="footer__container l-default">
      <div class="footer__part">
        <nuxt-link to="/" title="Перейти на главную" class="footer__logo">
          <IconLogoInvert class="footer__logo" />
        </nuxt-link>

        <p class="footer__year">&copy; Демо-проект (портфолио), {{ new Date().getFullYear() }}</p>
      </div>

      <div class="footer__right">
        <div class="footer__block footer__block--first">
          <ul class="footer__list">
            <li v-for="item in navItems" :key="item.name" class="footer__list-item">
              <NuxtLink :to="item.link" :prefetch="false" class="footer__link">{{ item.name }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer__block">
          <ul class="footer__list">
            <li v-for="item in navItems2" :key="item.name" class="footer__list-item">
              <NuxtLink :to="item.link" :prefetch="false" class="footer__link">{{ item.name }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import IconLogoInvert from '~/components/_icons/IconLogoInvert.vue';

const navItems = [
  {
    name: 'О сайте',
    link: '/info/about/',
    visible: true
  },
  {
    name: 'Вузам и колледжам',
    link: '/info/update/',
    visible: true
  },
  {
    name: 'Реклама',
    link: '/info/advertise/',
    visible: true
  },
  {
    name: 'Контакты',
    link: '/info/contacts/',
    visible: true
  }
];

const navItems2 = [
  {
    name: 'Журнал абитуриента',
    link: '/journal/',
    visible: true
  },
  {
    name: 'Обзоры и рейтинги',
    link: '/summary/',
    visible: true
  },
  {
    name: 'Атлас профессий',
    link: '/prof/',
    visible: true
  },
  {
    name: 'Колледжи по городам',
    link: '/ssuz/city/',
    visible: true
  },
  {
    name: 'Вузы по городам',
    link: '/vuz/city/',
    visible: true
  }
];
</script>

<style lang="scss" scoped>
.footer {
  padding: to-rem(40) 0 0;
  background-color: var(--base-footer);

  @media (min-width: 1024px) {
    padding: to-rem(40) 0;
  }

  &__container {
    margin-bottom: to-rem(56);
    @media (min-width: 1024px) {
      margin-bottom: 0;
      display: flex;
      justify-content: space-between;
    }
  }

  &__logo {
    display: inline-block;
    max-width: to-rem(85);

    @media (min-width: 768px) {
      max-width: to-rem(115);
    }

    @media (min-width: 1024px) {
      max-width: to-rem(180);
    }
  }

  &__part {
    margin-bottom: to-rem(32);
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    @media (min-width: 1024px) {
      margin-bottom: 0;
    }
  }

  &__year {
    color: var(--base-gray-60);
    font-weight: 500;
    color: var(--base-gray-60);
    font-weight: 500;
    margin-top: to-rem(10);
    font-size: to-rem(12);
    line-height: 167%;

    @media (min-width: 1024px) {
      font-size: to-rem(14);
      line-height: 157%;
    }
  }

  &__right {
    @media (min-width: 768px) {
      gap: to-rem(48);
      display: flex;
      margin-bottom: to-rem(32);
    }

    @media (min-width: 1024px) {
      margin-bottom: 0;
    }
  }

  &__block {
    margin-bottom: to-rem(32);

    @media (min-width: 768px) {
      margin-bottom: 0;
    }

    &--first {
      margin-bottom: to-rem(48);

      @media (min-width: 768px) {
        margin-bottom: 0;
      }
    }
  }

  &__list {
    &-item {
      margin-bottom: to-rem(8);
      @media (min-width: 1024px) {
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  &__link {
    font-weight: 500;
    font-size: to-rem(12);
    line-height: 167%;
    color: var(--base-white);

    @media (min-width: 1024px) {
      font-size: to-rem(14);
      line-height: 157%;
    }
  }
}
</style>
