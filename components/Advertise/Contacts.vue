<template>
  <Section title="Коммерческий отдел">
    <ul class="advertise-contacts">
      <li v-for="item in cards" :key="item.id" class="advertise-contacts__card">
        <component :is="item.icon" class="advertise-contacts__icon" />

        <p v-if="item.text" class="advertise-contacts__text">{{ item.text }}</p>
        <a v-if="item.link" :href="item.link" class="advertise-contacts__text">{{ item.link }}</a>
        <a v-if="item.mail" :href="`mailto:${item.mail}`" class="advertise-contacts__text">{{ item.mail }}</a>
        <a v-if="item.phone" :href="`tel:${item.phone}`" class="advertise-contacts__text">{{ item.phone }}</a>
      </li>
    </ul>
  </Section>
</template>

<script setup>
import Section from './Section.vue';
import IconNet from '~/components/_icons/IconNet.vue';
import IconMail from '~/components/_icons/IconMail.vue';
import IconPhone from '~/assets/icons/phone-contact.svg?component';
import IconContactUser from '~/components/_icons/IconContactUser.vue';

const cards = [
  { id: 1, text: 'Бергарт Сергей Александрович', icon: IconContactUser },
  { id: 2, phone: '+7 (000) 000-00-00', icon: IconPhone },
  { id: 3, mail: 'ads@university.example', icon: IconMail },
  { id: 4, link: 'https://example.com/', icon: IconNet }
];
</script>

<style lang="scss" scoped>
.advertise-contacts {
  display: flex;
  flex-direction: column;
  gap: to-rem(16);

  @media (min-width: 768px) {
    display: flex;
    flex-direction: row;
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
    display: flex;
    flex-direction: column;
    gap: to-rem(20);

    @media (min-width: 768px) {
      align-items: flex-start;
      flex-direction: column;
      width: to-rem(304);
    }
  }

  &__icon {
    width: to-rem(64);
    height: to-rem(37);
    display: flex;
    flex-shrink: 0;
  }

  &__text {
    font-size: to-rem(14);
    line-height: to-rem(22);
    font-weight: 500;
  }
}
</style>
