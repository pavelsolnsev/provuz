<template>
  <APopup popup-class="modal-share">
    <ATitle class="modal-share__title" tag="h3">Поделиться с друзьями</ATitle>

    <ul class="modal-share__list">
      <li class="modal-share__item">
        <button class="modal-share__button" @click="handleShare('tg')">
          <IconTg />
          Telegram
        </button>
      </li>
      <li class="modal-share__item">
        <button class="modal-share__button" @click="handleShare('vk')">
          <IconVk />
          Вконтакте
        </button>
      </li>
      <li class="modal-share__item">
        <button class="modal-share__button" @click="handleShare('whatsapp')">
          <IconWhatsApp />
          WhatsApp
        </button>
      </li>
    </ul>

    <AButton label="Скопировать ссылку" @click="handleCopyLink">
      <template #prepend-icon>
        <IconCopy class="modal-share__btn-icon" />
      </template>
    </AButton>
  </APopup>
</template>

<script setup>
import AButton from '~/components/_ui/a-button.vue';
import APopup from '~/components/_ui/a-popup.vue';
import ATitle from '~/components/_ui/a-title.vue';
import IconTg from '~/components/_icons/IconTg.vue';
import IconVk from '~/components/_icons/IconVk.vue';
import IconWhatsApp from '~/components/_icons/IconWhatsApp.vue';
import IconCopy from '~/components/_icons/IconCopy.vue';

const article = inject('article');

const handleShare = (key) => {
  const socialsData = {
    tg: `https://telegram.me/share/url?url=${window.location.href}&text=${article.value.name}`,
    vk: `https://vk.com/share.php?url=${window.location.href}
    &title=${article.value.name}&description=
    ${article.value.description}&image=${article.value?.image?.url}&noparse=true`,
    whatsapp: `https://api.whatsapp.com/send?text=${article.value.name}%20${window.location.href}`
  };
  const shareUrl = new URL(socialsData[key]);

  return window.open(shareUrl.href, '_blank');
};

const handleCopyLink = async () => {
  await navigator.clipboard.writeText(window.location.href);
};
</script>

<style lang="scss">
.modal-share {
  width: 100%;
  padding: to-rem(20);
  display: flex;
  max-height: 100%;
  margin: 0;
  top: 0;
  right: 0;
  flex-direction: column;
  border-radius: 0;

  @media (min-width: 768px) {
    padding: to-rem(24);
    width: to-rem(563);
    inset: -50%;
    margin: auto;
    max-height: max-content;
    border-radius: var(--border-radius-x4);
  }

  &__title {
    margin-bottom: to-rem(24);
    margin-top: to-rem(30);

    @media (min-width: 768px) {
      margin-top: 0;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);
    margin-bottom: to-rem(12);

    @media (min-width: 768px) {
      flex-direction: row;
      gap: to-rem(12);
    }
  }

  &__item {
    flex: 1;
  }

  &__button {
    width: 100%;
    background-color: inherit;
    border: none;
    padding: to-rem(14) to-rem(12);
    gap: to-rem(12);
    border-radius: var(--border-radius-x2);
    outline: 1px solid var(--base-gray-20);
    display: flex;
    align-items: center;
    font-weight: 500;
    font-size: to-rem(16);
    line-height: to-rem(24);
    transition: outline 0.3s ease;
    cursor: pointer;

    &:hover {
      outline: 1px solid var(--base-blue);
    }
  }

  &__btn-icon {
    margin-right: to-rem(10);
  }
}
</style>
