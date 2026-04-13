<!-- eslint-disable vue/no-v-html -->
<template>
  <ACard>
    <div class="opendoors-card" itemscope itemtype="https://schema.org/Event">
      <meta v-if="data?.name" itemprop="name" :content="data.name" />
      <meta
        v-if="data?.url"
        itemprop="url"
        :content="data.url ? (data.url_params ? data.url + data.url_params : data.url) : ''"
      />

      <meta v-if="data?.start_date" itemprop="startDate" :content="data?.start_date" />
      <meta v-if="data?.end_date" itemprop="endDate" :content="data?.end_date" />

      <meta
        v-if="data?.organization?.logotype_card?.url"
        itemprop="image"
        :content="data?.organization?.logotype_card?.url"
      />

      <div v-if="!data?.is_online && data?.address" itemprop="location" itemscope itemtype="https://schema.org/Place">
        <meta itemprop="name" :content="data?.organization?.name" />

        <div itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
          <meta itemprop="streetAddress" :content="data?.address" />
        </div>
      </div>

      <div v-if="data?.is_online" itemprop="location" itemscope itemtype="https://schema.org/VirtualLocation">
        <meta itemprop="url" :content="data?.url ? (data.url_params ? data.url + data.url_params : data.url) : ''" />
      </div>

      <div itemprop="organizer" itemscope itemtype="https://schema.org/Organization">
        <meta itemprop="name" :content="data?.organization?.name" />
        <meta
          v-if="data?.organization?.logotype_card?.url"
          itemprop="logo"
          :content="data?.organization.logotype_card?.url"
        />
      </div>

      <div class="opendoors-card__topline">
        <div class="opendoors-card__about">
          <div v-if="data?.organization?.name" class="opendoors-card__name">
            {{ data?.organization?.name }} {{ data?.faculty?.name ? ' / ' + data?.faculty?.name : '' }}
          </div>

          <div class="opendoors-card__event">
            <div v-if="data?.organization.logotype_card?.url" class="opendoors-card__event-logo">
              <picture class="opendoors-card__logo">
                <source :srcset="data?.organization.logotype_card?.url" type="image/webp" />
                <NuxtImg
                  :src="data?.organization.logotype_card?.url"
                  :alt="data?.name"
                  loading="lazy"
                  class="opendoors-card__logo-image"
                  itemprop="image"
                />
              </picture>
            </div>
            <div class="opendoors-card__event-about">
              <ATitle tag="h2" class="opendoors-card__subtitle" itemprop="name" size="sm">{{ data?.name }}</ATitle>
            </div>
          </div>

          <div
            ref="descriptionRef"
            class="opendoors-card__description"
            :class="{ 'opendoors-card__description--active': toggle }"
            itemprop="description"
            v-html="data?.about"
          ></div>

          <span
            v-if="showToggle"
            class="opendoors-card__description-toggle"
            :class="{ 'opendoors-card__description-toggle--active': toggle }"
            @click="toggle = !toggle"
          >
            {{ toggle ? 'Свернуть' : 'Развернуть' }}
            <IconArrowDownMore
              class="opendoors-card__description-icon"
              :class="{ 'opendoors-card__description-icon--active': toggle }"
            />
          </span>

          <div v-if="data?.address" class="opendoors-card__address" itemprop="location">
            <strong>Адрес:</strong> <span itemprop="adress">{{ data?.address }}</span>
          </div>
        </div>

        <div class="opendoors-card__info">
          <div class="opendoors-card__actions">
            <a
              v-if="data.url"
              :href="data.url_params ? data.url + data.url_params : data.url"
              v-bind="getLinkAttributes(data.url)"
              class="opendoors-card__button opendoors-card__button--link"
            >
              Подробнее
            </a>
            <AButton
              v-if="data.url"
              class="opendoors-card__button opendoors-card__button--apply"
              label="Поступить"
              variant="n-primary"
              block
              @click="
                openModalLead({
                  id: data?.id,
                  organization_name: data?.organization?.name
                })
              "
            />
          </div>

          <div class="opendoors-card__durations">
            <div v-if="data?.start_date_formatted" class="opendoors-card__duration">
              <div class="opendoors-card__duration-title">Дата:</div>
              <div class="opendoors-card__duration-value date">
                {{ data?.start_date_formatted.replace('в 00:00', '') }}
              </div>
            </div>
            <div class="opendoors-card__duration">
              <div class="opendoors-card__duration-title">Формат:</div>
              <div class="opendoors-card__duration-value">
                {{ data?.is_online ? 'Онлайн' : 'Очно' }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="opendoors-card__bottomline">
        <div class="opendoors-card__tags">
          <NuxtLink
            :to="`/${storeIndex.path === 'vuz' ? 'vuz' : 'ssuz'}/${data?.organization.slug}/`"
            itemprop="url"
            class="opendoors-card__tags-item"
          >
            {{ data?.organization.short_name }}
          </NuxtLink>
          <NuxtLink
            v-if="data.faculty"
            itemprop="url"
            :to="`/${storeIndex.path === 'vuz' ? 'vuz' : 'ssuz'}/${data?.organization.slug}/faculty/${
              data?.faculty.slug
            }/`"
            class="opendoors-card__tags-item"
          >
            {{ data?.faculty.short_name }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </ACard>
</template>

<script setup>
import ACard from '~/components/_ui/a-card.vue';
import ATitle from '~/components/_ui/a-title.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useIndexStore } from '~/store/index';
import IconArrowDownMore from '~/components/_icons/IconArrowDownMore.vue';
import { getLinkAttributes } from '~/composables/useExternalUrl';

const storeIndex = useIndexStore();

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {};
    }
  }
});

const toggle = ref(false);
const descriptionRef = ref(null);
const showToggle = ref(false);
onMounted(() => {
  if (descriptionRef.value && props.data?.about) {
    const rows = getTextLineCount(descriptionRef.value);
    if (rows > 3) {
      showToggle.value = true;
    }
  }
});

function getTextLineCount(element) {
  if (!element) return 0;

  if (!element.textContent.trim()) return 0;

  const computedStyle = window.getComputedStyle(element);
  const lineHeight = parseFloat(computedStyle.lineHeight);

  if (isNaN(lineHeight) || lineHeight === 0) {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getClientRects().length;
  }

  const contentHeight =
    element.scrollHeight - parseFloat(computedStyle.paddingTop) - parseFloat(computedStyle.paddingBottom);

  return Math.max(1, Math.round(contentHeight / lineHeight));
}

const openModalLead = (params) => {
  ym(useRuntimeConfig().public.yandexMetrika.id, 'reachGoal', 'list_dod_button_start');
  storeIndex.landParams = {
    entity_type: 'OrganizationEvent',
    entity_id: params.id,
    term: `card`,
    content: params.organization_name,
    ymAction: 'list_dod_button_success'
  };
  storeIndex.isOpenLendModal = true;
};
</script>

<style lang="scss" scoped>
.opendoors-card {
  &__topline {
    display: flex;
    gap: to-rem(16);
    flex-direction: column;

    @media (min-width: 768px) {
      gap: to-rem(24);
      flex-direction: row;
    }
  }

  &__bottomline {
    margin-top: to-rem(20);

    @media (min-width: 768px) {
      margin-top: to-rem(16);
      padding-top: to-rem(16);
      border-top: to-rem(1) solid #e7e7f3;
    }
  }

  &__about {
    flex: 1;
  }

  &__info {
    display: flex;
    flex-direction: column;

    @media (min-width: 768px) {
      width: to-rem(170);
      display: flex;
      flex-direction: column;
    }
  }

  &__tags {
    display: flex;
    gap: to-rem(8);

    &-item {
      display: flex;
      align-items: center;
      color: #005bf2;
      font-weight: 600;
      font-size: to-rem(12);
      padding: to-rem(8) to-rem(16);
      border-radius: to-rem(100);
      border: to-rem(1) solid #e7e7f3;
    }
  }

  &__durations {
    display: flex;
    flex-direction: row;
    gap: to-rem(12);
    order: 0;
    margin-bottom: to-rem(24);

    @media (min-width: 768px) {
      flex-direction: column;
    }

    @media (min-width: 1024px) {
      flex-direction: column;
      order: 1;
      margin-bottom: to-rem(0);
    }
  }

  &__duration {
    order: 0;
    flex: 1;
    font-size: to-rem(14);

    &:last-child {
      margin-bottom: 0;
    }

    @media (min-width: 768px) {
      text-align: right;
      margin-bottom: to-rem(12);
    }

    @media (min-width: 1024px) {
      text-align: right;
      margin-bottom: to-rem(12);
    }

    &-title {
      color: var(--base-gray-80);
      margin-bottom: to-rem(4);
    }

    &-value {
      font-weight: bold;
      color: var(--base-blue);
      font-size: to-rem(14);

      &.date {
        @media (min-width: 768px) {
          max-width: to-rem(126);
          margin-left: auto;
        }
      }
    }
  }

  &__actions {
    align-items: center;
    gap: to-rem(8);
    display: flex;
    flex-direction: row;
    order: 1;

    @media (min-width: 768px) {
      order: 0;
      display: flex;
      flex-direction: column;
      margin-bottom: to-rem(16);
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(20);
    }
  }

  &__button {
    flex: 1;

    @media (min-width: 768px) {
      flex: initial;
    }

    @media (min-width: 1024px) {
      margin-bottom: to-rem(8);

      &:last-child {
        margin-bottom: 0;
      }
    }

    &--link {
      display: flex;
      justify-content: center;
      align-items: center;
      flex: 1;
      height: to-rem(48);
      padding: 0 to-rem(16);
      border-radius: var(--border-radius-x2);
      font-size: to-rem(14);
      font-weight: 600;
      text-decoration: none;
      border: to-rem(1) solid #d5e0ea;
      color: var(--base-black);
      background-color: transparent;
      box-sizing: border-box;

      @media (min-width: 768px) {
        flex: initial;
        width: 100%;
      }
    }
  }

  &__event {
    display: flex;
    gap: to-rem(16);
    align-items: center;

    &-logo {
      width: to-rem(48);
      height: to-rem(48);
      overflow: hidden;
    }
  }

  &__name {
    font-style: italic;
    font-weight: 300;
    font-size: to-rem(14);
    line-height: 157%;
    margin-bottom: to-rem(16);
  }

  &__subtitle {
    font-weight: 700;
    font-size: to-rem(18);
    line-height: 133%;
  }

  &__event {
    margin-bottom: to-rem(16);
  }

  &__description {
    font-size: to-rem(14);
    line-height: 157%;
    margin-bottom: to-rem(12);

    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;

    display: -moz-box;
    display: -ms-flexbox;
    line-clamp: 3;
    box-orient: vertical;

    &--active {
      display: block;
      overflow: visible;
      -webkit-line-clamp: unset;
      line-clamp: unset;
    }

    &-toggle {
      margin-top: to-rem(8);
      color: #005bf2;
      font-weight: 500;
      font-size: to-rem(14);
      line-height: 157%;
      display: flex;
      align-items: center;
      cursor: pointer;
    }
  }

  &__address {
    margin-top: to-rem(12);
    font-size: to-rem(14);
    line-height: 157%;

    strong {
      font-weight: 600;
    }
  }
}
</style>
