<template>
  <section v-if="storeApi.organizationData" class="org-contact">
    <ATitle class="org-contact__title" tag="h3" size="xl"
      >{{ !isFaculty ? 'Контакты' : 'Контактная информация' }}
      <template v-if="!isFaculty"> {{ injectData?.short_name }} </template></ATitle
    >

    <address class="org-contact__cards">
      <div
        v-for="(item, index) in contactsWithAttributes"
        :key="index"
        class="org-contact__card"
        :class="{ active: item.active }"
      >
        <component :is="item.icon" class="org-contact__icon" />

        <p :aria-hidden="item.href ? 'true' : 'false'">{{ item.text }}</p>
        <a v-if="item.href" v-bind="item.linkAttributes" :href="item.href">{{ item.text }}</a>
      </div>
    </address>

    <footer v-if="!isHideLink" class="org-contact__action">
      <AButton :to="route.path + 'contacts'" is-link variant="n-outline" @click.stop>Контакты</AButton>
    </footer>
  </section>
</template>
<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import { getLinkAttributes } from '~/composables/useExternalUrl';
import { useApiStore } from '~/store/api';
import { markRaw } from 'vue';
import IconLocation from '~/components/_icons/IconLocation.vue';
import IconNet from '~/components/_icons/IconNet.vue';
import IconMail from '~/components/_icons/IconMail.vue';
import IconPhone from '~/assets/icons/phone-contact.svg?component';

const props = defineProps({
  isFaculty: {
    type: Boolean,
    default: false
  },
  isHideLink: {
    type: Boolean,
    default: false
  }
});

const route = useRoute();
const storeApi = useApiStore();

const injectData = !props.isFaculty ? storeApi.organizationData : storeApi.facultyData;

const data = computed(() => {
  const result = [];

  if (injectData.address) {
    result.push({
      text: injectData.address,
      icon: markRaw(IconLocation)
    });
  }

  if (injectData.url) {
    const url = new URL(injectData.url);
    result.push({ text: url.hostname, icon: markRaw(IconNet), href: url.href });
  }

  if (injectData.email) {
    result.push({ text: injectData.email, icon: markRaw(IconMail), href: `mailto:${injectData.email}` });
  }

  if (injectData.phone) {
    const getNumbers = injectData.phone.replace(/\D/g, '');
    result.push({ text: injectData.phone, icon: markRaw(IconPhone), href: `tel:${getNumbers}` });
  }

  return result;
});

// Вычисляем атрибуты для каждого контакта
const contactsWithAttributes = computed(() => {
  return data.value.map((contact) => ({
    ...contact,
    linkAttributes: getLinkAttributes(contact.href)
  }));
});
</script>
<style lang="scss">
.org-contact {
  margin-bottom: to-rem(40);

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
    display: flex;
    flex-direction: column;
    gap: to-rem(20);

    @media (min-width: 768px) {
      align-items: flex-start;
      flex-direction: column;
      width: to-rem(304);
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

  &__action {
    margin-top: to-rem(24);
    text-align: center;
  }
}
</style>
