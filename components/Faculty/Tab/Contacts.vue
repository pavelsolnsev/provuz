<template>
  <section class="org-tab-contacts">
    <ATitle tag="h2" class="org-tab-contacts__title" size="2xl"
      >Контакты
      {{
        !isFaculty
          ? storeApi.organizationData.short_name
          : `${injectData.short_name} ${storeApi.organizationData.short_name}`
      }}</ATitle
    >

    <div class="org-tab-contacts__block">
      <div class="org-tab-contacts__dashboard-wrapper">
        <div v-if="commissionAndFaculties?.length" class="org-tab-contacts__dashboard">
          <ADetails
            v-for="(item, index) in commissionAndFaculties"
            :key="item.id"
            :label="item?.name || 'Приемная комиссия'"
            :is-open="detailsActiveIdx === index"
            @handle-open="handleOpenDetails($event, { index, ...item })"
          >
            <address>
              <ul v-if="item" class="org-tab-contacts__details-list">
                <li v-for="(value, key) in item" :key="key" class="org-tab-contacts__details-item">
                  <template v-if="iconMapa[key] && value">
                    <div class="org-tab-contacts__icon-wrapper">
                      <component :is="iconMapa[key]" />
                    </div>
                    <a
                      v-if="key !== 'schedule'"
                      :href="getHrefAttr(key, value)"
                      v-bind="getLinkAttributes(getHrefAttr(key, value))"
                      @click.stop
                    >
                    </a>
                    <span v-if="!['schedule', 'url', 'site'].includes(key)">{{ value }}</span>
                    <span v-else-if="['site', 'url'].includes(key) && value">{{ getUrlText(value) }}</span>
                    <span v-else-if="key === 'schedule' && value?.length">
                      Режим работы:
                      <span
                        v-for="(schedule, scheduleIdx) in value"
                        :key="scheduleIdx"
                        :class="{ schedule: value.length > 1 }"
                      >
                        {{ schedule.days }} {{ schedule.time }}
                      </span>
                    </span>
                  </template>
                </li>
              </ul>
            </address>
          </ADetails>
        </div>
      </div>

      <client-only>
        <YandexMap
          :coordinates="coordinates"
          :controls="controls"
          :zoom="17"
          :events="[]"
          :behaviors="behaviors"
          @created="handleMapInit"
        >
          <YandexMarker
            :key="detailsActiveIdx + 1"
            :coordinates="coordinates"
            :marker-id="detailsActiveIdx + 1"
            :options="{
              iconColor: '#5A31FF'
            }"
            :properties="{
              iconCaption: selectItem?.name || 'Приемная комиссия'
            }"
            :events="[]"
          />
        </YandexMap>
      </client-only>
    </div>
  </section>
</template>

<script setup>
import ADetails from '~/components/_ui/a-details.vue';
import ATitle from '~/components/_ui/a-title.vue';
import { useApiStore } from '~/store/api';
import { getLinkAttributes } from '~/composables/useExternalUrl';
import IconContactsLocation from '~/components/_icons/IconContactsLocation.vue';
import IconContactsHome from '~/components/_icons/IconContactsHome.vue';
import IconContactsMail from '~/components/_icons/IconContactsMail.vue';
import IconContactsPhone from '~/components/_icons/IconContactsPhone.vue';
import IconContactsCalendar from '~/components/_icons/IconContactsCalendar.vue';

import { useApiOffices, useApiFaculties } from '@/composables/api';

const props = defineProps({
  isFaculty: {
    type: Boolean,
    default: false
  }
});

const viewport = useViewport();
const storeApi = useApiStore();

const injectData = !props.isFaculty ? storeApi.organizationData : storeApi.facultyData;

const officesParams = computed(() => ({
  organization_id: !props.isFaculty ? injectData?.id : undefined,
  faculty_id: props.isFaculty ? injectData?.id : undefined
}));
const contactsParams = computed(() => ({
  parent_id: injectData.id,
  type: 'faculty',
  is_published: true,
  has_programs: true,
  perPage: 'all',
  width: [
    'faculty_specialities_budget_places_sum',
    'faculty_specialities_commercial_places_sum',
    'faculty_unique_forms',
    'faculty_specialities_min_cost',
    'faculty_specialities_count'
  ].join()
}));

if (!props.isFaculty) {
  await Promise.all([useApiOffices(officesParams).suspense(), useApiFaculties(contactsParams).suspense()]);
}

const offices = reactive(storeApi.officesData);
const contacts = reactive(storeApi.facultiesData);

const selectItem = ref(
  offices?.length
    ? offices[0]
    : contacts?.length
    ? contacts[0]
    : { ...injectData, name: `${injectData.short_name} ${storeApi.organizationData.short_name}` }
);

const coordinates = ref([selectItem.value?.longitude, selectItem.value?.latitude]);
const controls = ['zoomControl'];
const behaviors = ref(['dblClickZoom', 'multiTouch', 'drag']);
if (viewport.isLessThan('desktop')) {
  behaviors.value = behaviors.value.filter((el) => el !== 'drag');
}
const map = shallowRef(null);

const handleWheel = (event) => {
  if (event.ctrlKey) {
    map.value.behaviors.enable('scrollZoom');
  } else {
    map.value.behaviors.disable('scrollZoom');
  }
};

const handleMapInit = (ymap) => {
  map.value = ymap;

  window.addEventListener('keyup', handleWheel);
  window.addEventListener('keydown', handleWheel);
};

onBeforeUnmount(() => {
  window.removeEventListener('keyup', handleWheel);
  window.removeEventListener('keydown', handleWheel);
});

const generalData = { ...storeApi.organizationData, name: 'Общие контакты' };

const commissionAndFaculties = computed(() =>
  !props.isFaculty
    ? [...offices, generalData, ...contacts]
    : [{ ...injectData, name: `${injectData.name} ${storeApi.organizationData.short_name}` }]
);

const getHrefAttr = (key, value) => {
  const params = {
    phone: 'tel:',
    email: 'mailto:',
    url: true
  };
  if (!params[key]) return null;

  if (key === 'phone' && value) {
    const getNumber = value?.replace(/\D/g, '');
    return params[key] + getNumber;
  }
  if (key === 'url' && value) {
    const url = new URL(value);
    return url.href;
  }
  if (key === 'site' && value) {
    const [host, path] = value.split('/');
    return 'https://' + `${host}${encodeURIComponent(path)}`;
  }
  if (key === 'email' && value) {
    return params[key] + value;
  }
};

const getUrlText = (value) => {
  const url = new URL(value);
  return url.hostname;
};

watch(viewport.breakpoint, (newBreakpoint, oldBreakpoint) => {
  if (oldBreakpoint === 'desktop' && newBreakpoint === 'tablet') {
    behaviors.value = behaviors.value.filter((el) => el !== 'drag');
  }
  if (oldBreakpoint === 'tablet' && newBreakpoint === 'desktop') {
    behaviors.value.push('drag');
  }
});

const iconMapa = {
  // key: 'IconContactsDoor',
  address: IconContactsLocation,
  // key: 'IconContactsTime',
  url: IconContactsHome,
  site: IconContactsHome,
  email: IconContactsMail,
  schedule: IconContactsCalendar,
  phone: IconContactsPhone
};

const detailsActiveIdx = ref(0);
const handleOpenDetails = (_, item) => {
  detailsActiveIdx.value = item.index;
  coordinates.value = [item.longitude, item.latitude];
  selectItem.value = item;
};
</script>

<style lang="scss">
.org-tab-contacts {
  position: relative;
  margin-bottom: to-rem(24);

  @media (min-width: 1024px) {
    margin-bottom: to-rem(64);
  }

  &__title {
    padding-bottom: to-rem(32);
    margin-bottom: to-rem(32);
    border-bottom: to-rem(1) solid var(--base-gray-20);
  }

  &__block {
    display: flex;
    flex-direction: column;
    gap: to-rem(24);

    @media (min-width: 1024px) {
      flex-direction: row;
    }
  }

  &__dashboard {
    overflow-y: auto;
    padding-right: to-rem(10);
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: to-rem(8);

    @include block-scroll;

    &-wrapper {
      border-radius: var(--border-radius-x4);
      flex-shrink: 0;
      max-height: to-rem(563);
      overflow: auto;

      @media (min-width: 1024px) {
        flex-basis: to-rem(380);
        max-height: to-rem(683);
      }
    }

    .a-details {
      background-color: var(--base-gray-10);

      @media (min-width: 1024px) {
        background-color: var(--base-white);
      }
    }
  }

  &__icon-wrapper {
    padding: to-rem(3);
    background-color: var(--base-gray-10);
    border-radius: var(--border-radius-x2);

    @media (min-width: 1024px) {
      padding: to-rem(6.8) to-rem(6.4);
    }
  }

  &__details {
    &-list {
      position: relative;
    }

    &-item:not(:empty) {
      position: relative;
      padding-block: to-rem(8);
      display: flex;
      align-items: center;
      gap: to-rem(10);
      font-size: to-rem(12);
      line-height: to-rem(20);
      font-weight: 500;
      font-style: normal;

      @media (min-width: 1024px) {
        font-size: to-rem(14);
        line-height: to-rem(22);
      }

      .schedule {
        display: block;
      }

      span {
        color: var(--base-gray-80);
        text-align: start;
      }

      a {
        position: absolute;
        inset: 0;
      }

      svg {
        box-sizing: border-box;
        width: to-rem(19);
        height: to-rem(19);
        flex-shrink: 0;
      }
    }
  }

  .yandex {
    &-container {
      border-radius: var(--border-radius-x4);
      height: to-rem(483);
      width: 100%;
      overflow: hidden;

      @media (min-width: 1024px) {
        height: to-rem(683);
      }
    }
  }
}
</style>
