<template>
  <div v-if="sectionData.isOpen" class="modal-search">
    <div class="modal-search__container l-default">
      <div v-if="viewport.isLessOrEquals('tablet')" class="modal-search__close">
        <IconClose @click="handleClose" />
      </div>
      <ATitle tag="h3" class="modal-search__title">Поиск по сайту</ATitle>
      <div class="modal-search__top">
        <AInput v-model="sectionData.search" placeholder="Название вуза или колледжа">
          <template #prepend>
            <IconSearchModal />
          </template>
        </AInput>
        <AButton v-if="viewport.isGreaterThan('tablet')" variant="tertiary" @click="handleClose">Закрыть</AButton>
      </div>
      <div class="modal-search__results">
        <div v-if="organizationsData?.length" class="modal-search__list">
          <div v-for="item in organizationsData" :key="item.id" class="modal-search__result">
            <div class="modal-search__result-type">{{ TYPE_MAP[item?.type] }} / {{ item?.city.name }}</div>
            <div class="modal-search__result-name">
              <NuxtLink
                :to="`/${item.type === 'university' ? 'vuz' : 'ssuz'}/${item.slug}/`"
                class="modal-search__result-link"
                @click.stop="handleClose"
                >{{ item?.name }}
                <template v-if="item.type === 'faculty'"> ({{ item?.parent.short_name }}) </template></NuxtLink
              >
            </div>
          </div>
        </div>
        <p
          v-if="!organizationsData?.length && sectionData.isActiveSearch && sectionData.search"
          class="modal-search__message"
        >
          Ничего не найдено
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import ATitle from '~/components/_ui/a-title.vue';
import AInput from '~/components/_ui/a-input.vue';
import AButton from '~/components/_ui/a-button.vue';
import { useApiOrganizations } from '@/composables/api/';
import IconClose from '~/components/_icons/IconClose.vue';
import IconSearchModal from '~/components/_icons/IconSearchModal.vue';

const emit = defineEmits(['close']);

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
    required: true
  }
});

const viewport = useViewport();

const sectionData = reactive({
  isOpen: props.open,
  isLoading: false,
  isActiveSearch: false,
  search: ''
});

const TYPE_MAP = {
  university: 'Университет',
  college: 'Колледж',
  faculty: 'Факультет'
};
const organizationsData = ref([]);

const handleClose = () => {
  sectionData.isOpen = false;
  organizationsData.value = [];
  emit('close');
};

const organizationsOpt = ref({
  with: 'subject,city',
  perPage: 50,
  page: 1,
  name_or_abbr: sectionData.search,
  is_published: true
});

const organizationsParams = ref(organizationsOpt.value);
const organizationsQuery = useApiOrganizations(organizationsParams);

const fetchOrganizations = async () => {
  organizationsParams.value = organizationsOpt.value;
  await organizationsQuery.refetch();
  organizationsData.value = organizationsQuery.data.value?.data || [];
  sectionData.isLoading = false;

  if (!sectionData.isActiveSearch) {
    sectionData.isActiveSearch = true;
  }
};

const debouncedFetch = useDebounce((newValue) => {
  if (!newValue.trim().length) {
    sectionData.isLoading = false;
    organizationsData.value = [];

    return false;
  }

  fetchOrganizations();
}, 1000);

watch(
  () => sectionData.search,
  (newValue) => {
    if (!newValue) {
      sectionData.isActiveSearch = false;
    }
    organizationsOpt.value.name_or_abbr = newValue;
    debouncedFetch(newValue);
  }
);
</script>

<style lang="scss" scoped>
.modal-search {
  inset: 0;
  position: fixed;
  z-index: 1000;
  padding: to-rem(50) 0 to-rem(24);
  background-color: var(--base-gray-10);
  overflow: hidden;

  @media (min-width: 1024px) {
    padding: to-rem(24) to-rem(42);
    background-color: var(--base-white);
  }

  &__title {
    margin-bottom: to-rem(24);

    @media (min-width: 1024px) {
      display: none;
    }
  }

  &__message {
    font-weight: 500;
    font-size: to-rem(20);
    line-height: to-rem(22);

    @media (min-width: 768px) {
      font-size: to-rem(24);
      line-height: to-rem(32);
    }
  }

  &__top {
    gap: to-rem(8);
    display: flex;
    margin-bottom: to-rem(24);
  }

  &__results {
    height: calc(100vh - 154px);
    overflow-y: auto;
    padding-right: to-rem(8);

    @include block-scroll;
  }

  &__list {
    gap: to-rem(12);
    display: flex;
    flex-direction: column;
  }

  &__result {
    padding: to-rem(20);
    border-radius: var(--border-radius-x3);
    background-color: var(--base-white);

    @media (min-width: 1024px) {
      background-color: var(--base-gray-10);
    }

    &-type {
      font-size: to-rem(14);
      line-height: to-rem(22);
      font-style: italic;
      margin-bottom: to-rem(16);
    }

    &-link {
      font-size: to-rem(18);
      line-height: to-rem(26);
      color: var(--base-blue);
      font-weight: 600;
    }
  }

  &__close {
    position: absolute;
    top: to-rem(12);
    right: to-rem(12);
    border: none;
    background-color: var(--base-gray-20);
    border-radius: to-rem(100);
    padding: to-rem(8);
    cursor: pointer;
    transition: background 0.4s ease-in-out;

    &:hover {
      background-color: var(--base-gray-10);
    }
  }
}
</style>
