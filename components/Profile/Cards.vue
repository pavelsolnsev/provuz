<template>
  <div class="profile-cards">
    <ProfileCard
      title="Личные данные"
      :disabled-save="isDisabledSave"
      :is-saved="isSaved.user"
      @cancel="cancelMainFields"
      @save="saveMainFields"
    >
      <div class="profile-cards__form profile-cards__form-personal">
        <AInput v-model="user.name" custom-placeholder="ФИО" name="fio" required class="profile-cards__input" />
        <AInput v-model="user.city" name="city" custom-placeholder="Город" required class="profile-cards__input" />
        <AInput
          v-model="user.email"
          name="email"
          custom-placeholder="Электронная почта"
          :regular-value="regularEmailValue"
          :max-length="256"
          :error-params="errorParams.email"
          required
          class="profile-cards__input"
        />
        <AInput
          v-model="user.phone"
          v-maska="'+7 (###) ###-##-##'"
          :regular-value="regularPhoneValue"
          :error-params="errorParams.phone"
          name="phone"
          custom-placeholder="Телефон"
          required
          class="profile-cards__input"
        />
      </div>
    </ProfileCard>

    <ProfileCard
      :is-saved="isSaved.about"
      :path="aboutPath"
      :disabled-path="!aboutPath"
      title="О себе"
      description="На основе этих данных будут подбираться рекомендации"
      @cancel="cancelAboutFields"
      @save="saveAboutFields"
    >
      <div class="profile-cards__form profile-cards__form-about">
        <ASelect
          v-model="about.organization_type"
          :options="ORGANIZATION_TYPE"
          item-text="name"
          item-value="slug"
          placeholder="Хочу поступить в"
          size="small"
          class="profile-cards__select"
        />
        <ASelect
          v-model="about.city_slug"
          :options="cities"
          search-placeholder="Поиск..."
          placeholder="Место обучения"
          use-server-search
          with-search
          item-text="name"
          item-value="slug"
          size="small"
          class="profile-cards__select"
          @search="handleCitiesSearch"
        />
        <ASelect
          v-model="about[levelKey]"
          :options="LEVEL_OR_BASE[about?.organization_type || 'university']"
          placeholder="Желаемый уровень образования"
          size="small"
          class="profile-cards__select"
          item-text="name"
          item-value="slug"
        />
        <ASelect
          v-model="about.direction_slug"
          :options="directions"
          placeholder="Направление"
          size="small"
          class="profile-cards__select"
          item-text="name"
          item-value="slug"
        />
        <ASelect
          v-model="about.form_slug"
          :options="FORMS"
          placeholder="Форма обучения"
          size="small"
          class="profile-cards__select"
          item-text="name"
          item-value="slug"
        />
        <ASelect
          v-model="about.planned_education_date"
          :options="PLANNED_EDUCATION"
          placeholder="Планирую поступать"
          size="small"
          item-text="name"
          item-value="slug"
          class="profile-cards__select"
        />
      </div>
    </ProfileCard>

    <div class="profile-cards__delete-wrapper">
      <AButton label="Удалить аккаунт" variant="secondary" class="profile-cards__delete" @click="handleDelete" />
    </div>
  </div>
</template>

<script setup>
import AInput from '~/components/_ui/a-input.vue';
import ASelect from '~/components/_ui/a-select.vue';
import AButton from '~/components/_ui/a-button.vue';
import { FORMS, ORGANIZATION_TYPE, LEVEL_OR_BASE, PLANNED_EDUCATION } from '~/shared/constants';
import { useApiCities, useApiPutUser, useApiDirections } from '@/composables/api/';
import { useTimeoutFn } from '@vueuse/core';

const authStore = useAuthStore();
const { mutateAsync: putUser } = useApiPutUser();
const errorParams = ref({
  phone: null,
  email: null
});
const user = ref({ ...authStore.user, extra: undefined });
const about = ref({ ...authStore.user?.extra });
const isSaved = reactive({
  user: false,
  about: false
});

const timeOut = () => {
  if (isSaved.user) {
    isSaved.user = false;
  }
  if (isSaved.about) {
    isSaved.about = false;
  }
};

const { start } = useTimeoutFn(timeOut, 5000, { immediate: false });
const levelKey = computed(() => {
  if (!about.value.organization_type) return 'level_slug';

  if (about.value.organization_type === 'college') {
    return 'base_slug';
  }

  return 'level_slug';
});

const EMAIL_REGEXP =
  /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/iu;

const regularEmailValue = computed(() => {
  const { email } = user.value;
  if (email?.length) {
    return !EMAIL_REGEXP.test(email);
  }

  return true;
});
const regularPhoneValue = computed(() => {
  const { phone } = user.value;
  if (phone?.length) {
    const getNumbers = phone.match(/\d+/g)?.join('');
    return getNumbers?.length !== 11;
  }

  return true;
});

const isDisabledSave = computed(
  () =>
    !Object.values({ ...user.value, id: undefined, created_at: undefined })
      .filter((el) => el !== undefined)
      .every(Boolean) ||
    regularEmailValue.value ||
    regularPhoneValue.value
);
const cancelMainFields = () => {
  user.value = { ...authStore.user, extra: undefined };
};

const cancelAboutFields = () => {
  about.value = { ...authStore.user.extra };

  for (const key in about.value) {
    about.value[key] = null;
  }
};

const aboutPath = computed(() => {
  // Удаляем ключи с null/undefined значениями
  const validAbout = Object.fromEntries(Object.entries(about.value).filter(([_, value]) => value != null));

  if (!Object.keys(validAbout).length) return null;

  let path;
  const query = { ...validAbout };

  delete query.planned_education_date;

  if (query?.organization_type) {
    path = query.organization_type === 'college' ? '/ssuz' : '/vuz';
    delete query.organization_type;
  } else {
    path = '/vuz';
  }

  if (query?.city_slug) {
    path += `/city/${query.city_slug}`;
    delete query.city_slug;
  }

  if (query?.base_slug && validAbout.organization_type === 'college') {
    query.base = query.base_slug;
    delete query.base_slug;
  } else if (query?.level_slug) {
    query.level = query.level_slug;
    delete query.level_slug;
  }

  if (query?.form_slug) {
    query.form = query.form_slug;
    delete query.form_slug;
  }

  if (query?.direction_slug) {
    query.group = query.direction_slug;
    delete query.direction_slug;
  }

  return { path, query };
});

const saveMainFields = async () => {
  const body = { ...user.value, ...authStore.user.extra };
  delete body.created_at;
  delete body.id;

  for (const key in body) {
    if (!body[key]) delete body[key];
  }

  try {
    const payload = await putUser(body);

    if (payload && !(payload instanceof Error)) {
      authStore.user = payload;
      isSaved.user = true;
      start();
    }
  } catch (error) {
    if (error?.data?.message?.includes('Номер')) {
      const errorObj = {
        active: true,
        text: 'Такой номер уже существует'
      };
      errorParams.value.phone = errorObj;
    }
    if (error?.data?.message?.includes('Почта')) {
      const errorObj = {
        active: true,
        text: 'Такой email уже существует'
      };
      errorParams.value.email = errorObj;
    }
  }
};

const saveAboutFields = async () => {
  const body = { ...authStore.user, ...about.value };
  delete body.extra;
  delete body.created_at;
  delete body.id;

  for (const key in body) {
    if (typeof body[key] === 'object' && body[key] !== null) {
      body[key] = body[key].slug;
    }
    if (!body[key]) delete body[key];
  }

  try {
    const payload = await putUser(body);

    if (payload && !(payload instanceof Error)) {
      authStore.user = payload;
      isSaved.about = true;
      start();
    }
  } catch (error) {
    console.error('Error updating user:', error);
  }
};

const searchCities = ref(null);

const citiesParams = ref({
  orderBy: 'sort',
  perPage: 16,
  name: searchCities.value || undefined
});

const citiesQuery = useApiCities(citiesParams);
const directionsQuery = useApiDirections();

await Promise.allSettled([citiesQuery.suspense(), directionsQuery.suspense()]);

const cities = computed(() => citiesQuery.data.value || []);
const directions = computed(() => directionsQuery.data.value || []);
const refreshCities = () => {
  citiesQuery.refetch();
};

const handleCitiesSearch = (value) => {
  searchCities.value = value;
  citiesParams.value.name = value || undefined;
  refreshCities();
};

const handleDelete = () => {
  const key = user.value.phone?.length ? 'phone' : 'email';
  const value = user.value[key];

  authStore.modalParams = {
    key,
    value,
    action: 'delete'
  };
  authStore.isOpenModal = true;
};
</script>

<style lang="scss">
.profile-cards {
  display: flex;
  flex-direction: column;
  gap: to-rem(24);

  &__form {
    display: flex;
    flex-direction: column;
    gap: to-rem(12);

    @media (min-width: 768px) {
      flex-direction: row;
      flex-wrap: wrap;
    }

    &-personal > .profile-cards__input:nth-child(1) {
      flex: 1 100%;
    }
    &-about > .profile-cards__select {
      flex: 0 1 32%;

      .a-select__placeholder {
        color: var(--base-black);
      }
    }
  }

  &__checkbox {
    padding-block: to-rem(22);
    background-color: var(--base-white);
    width: to-rem(363);
  }

  &__delete {
    margin-top: to-rem(30);
    margin-inline: auto;
    width: 100%;

    @media (min-width: 768px) {
      flex-direction: row;
      flex-wrap: wrap;
      width: to-rem(200);
    }

    &-wrapper {
      display: flex;
      width: 100%;
    }
  }

  &__select {
    .a-select {
      &__list {
        border: to-rem(1) solid var(--base-gray-20);
        border-top: 0;

        &-option {
          height: to-rem(36);
        }
      }

      &__input {
        background-color: var(--base-white);
        border: to-rem(1) solid var(--base-gray-20);
        border-radius: var(--border-radius-x2);
        font-size: to-rem(14);
        color: var(--base-gray-40);
        height: to-rem(48);

        &::before {
          top: to-rem(12);
        }
      }
    }
  }
}
</style>
