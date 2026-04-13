<template>
  <section class="org-contact">
    <ATitle class="org-contact__title" tag="h3">{{ data.title }}</ATitle>

    <address class="org-contact__cards">
      <div v-for="(item, index) in contactsWithAttributes" :key="index" class="org-contact__card">
        <component :is="'Icon' + item.icon" class="org-contact__icon" />

        <p :aria-hidden="item.href ? 'true' : 'false'">{{ item.text }}</p>
        <a v-if="item.href" v-bind="item.linkAttributes" :href="item.href">{{ item.text }}</a>
      </div>
    </address>
  </section>
</template>
<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import { getLinkAttributes } from '~/composables/useExternalUrl';

const data = {
  title: 'Контактная информация',
  contacts: [
    {
      text: 'ул. Примерная, д. 1 (демо-адрес)',
      icon: 'Location',
      active: true
    },
    { text: 'https://university.example', icon: 'Net', href: 'https://university.example' },
    { text: 'demo@university.example', icon: 'Mail', href: 'mailto:demo@university.example' },
    { text: '+7 (000) 000-00-00', icon: 'Phone', href: 'tel:+70000000000' }
  ]
};

// Вычисляем атрибуты для каждого контакта
const contactsWithAttributes = computed(() => {
  return data.contacts.map((contact) => ({
    ...contact,
    linkAttributes: getLinkAttributes(contact.href)
  }));
});
</script>
<style lang="scss">
.org-contact {
  margin-bottom: to-rem(40);

  @media (min-width: 768px) {
    margin-bottom: to-rem(48);
  }

  &__title {
    margin-bottom: to-rem(24);
  }

  &__cards {
    display: flex;
    flex-direction: column;
    gap: to-rem(16);

    @media (min-width: 768px) {
      flex-direction: row;
    }
  }

  &__card {
    position: relative;
    width: 100%;
    border-radius: var(--border-radius-x2);
    background-color: var(--base-white);
    padding: to-rem(16);
    transition: background 0.4s ease-in-out;
    font-weight: 500;
    line-height: to-rem(24);
    font-style: normal;
    background-color: var(--base-gray-10);
    display: flex;
    flex-direction: column;
    gap: to-rem(24);

    @media (min-width: 768px) {
      align-items: flex-start;
      flex-direction: column;
      width: to-rem(304);
    }

    &:hover,
    &.active {
      background-color: var(--base-yellow);
    }

    a {
      opacity: 0;
      position: absolute;
      width: 100%;
      height: 100%;
      inset: 0;
    }
  }

  &__icon {
    width: to-rem(64);
    height: to-rem(35);
    display: flex;
    flex-shrink: 0;
  }
}
</style>
