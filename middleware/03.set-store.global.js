import { useFilterStore } from '~/store/filter';
import { useIndexStore } from '~/store/index';
import {
  LEVEL_DEFAULT,
  FILTER_ORDER_ATTRIBUTES,
  EGE_ORDER_ATTRIBUTES,
  REST_ATTRIBUTES,
  METRIC_ATTRIBUTES,
  PROF_ATTRIBUTES
} from '@/shared/constants';

// Импорты эндпоинтов и ключей
import endpoints from '@/shared/api/endpoints';
import keys from '@/shared/api/keys';

// Импорт вспомогательных функций
import useSortArrayByField from '@/composables/useSortArrayByField';

import useApiQueryClient from '@/composables/useApiQueryClient';
const { fetchApiWithQueryClient } = useApiQueryClient();

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { query, params } = to;

  const cPath = to.path !== '//' ? to.path.split('/')[1] : '';

  const storeIndex = useIndexStore();
  const storeFilter = useFilterStore();

  if (Object.keys(query).length) {
    const unionParams = [
      ...FILTER_ORDER_ATTRIBUTES,
      ...EGE_ORDER_ATTRIBUTES,
      ...REST_ATTRIBUTES,
      ...METRIC_ATTRIBUTES,
      ...PROF_ATTRIBUTES,
      ...['page']
    ];

    const difference = Object.keys(query).filter((x) => !unionParams.includes(x));

    if (difference.length) {
      throw createError({
        statusCode: 404,
        statusMessage: '--- Params Not Found ---',
        fatal: true
      });
    }
  }

  if (!storeFilter.directions || !storeFilter.directions.length) {
    const directionsResult = await fetchApiWithQueryClient([...keys.directions, { perPage: 0 }], endpoints.directions, {
      params: { perPage: 0 }
    });
    // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
    const directions = Array.isArray(directionsResult) ? directionsResult : directionsResult?.data || [];
    // Гарантируем, что передаем массив в useSortArrayByField
    const directionsArray = Array.isArray(directions) ? directions : [];
    storeFilter.directions = useSortArrayByField(directionsArray, 'name');
  }

  if (query.level && !['mag', 'phd'].includes(query.level)) {
    throw createError({
      statusCode: 404,
      statusMessage: '--- Level Not Found ---',
      fatal: true
    });
  }

  if (query.base && !['9', '11'].includes(query.base)) {
    throw createError({
      statusCode: 404,
      statusMessage: '--- Base Not Found ---',
      fatal: true
    });
  }

  if (query.spec) {
    const specsResult =
      query.spec.length < 8
        ? await fetchApiWithQueryClient(
            [...keys.okso3, { code: query.spec, with: 'direction,similar_specialities' }],
            endpoints.okso3,
            {
              params: {
                code: query.spec,
                with: 'direction,similar_specialities'
              }
            }
          )
        : await fetchApiWithQueryClient(
            [...keys.okso6, { code: query.spec, with: 'direction,similar_specialities' }],
            endpoints.okso6,
            {
              params: {
                code: query.spec,
                with: 'direction,similar_specialities'
              }
            }
          );
    // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
    const specs = Array.isArray(specsResult) ? specsResult : specsResult?.data || [];

    const specsItemResult =
      query.spec.length < 8
        ? await fetchApiWithQueryClient(
            [
              ...keys.okso3,
              {
                level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
                direction_slug: specs[0].direction.slug,
                base_slug: cPath === 'vuz' ? undefined : query.base,
                perPage: 'all'
              }
            ],
            endpoints.okso3,
            {
              params: {
                level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
                direction_slug: specs[0].direction.slug,
                base_slug: cPath === 'vuz' ? undefined : query.base,
                perPage: 'all'
              }
            }
          )
        : await fetchApiWithQueryClient(
            [
              ...keys.okso6,
              {
                level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
                direction_slug: specs[0].direction.slug,
                base_slug: cPath === 'vuz' ? undefined : query.base,
                perPage: 'all'
              }
            ],
            endpoints.okso6,
            {
              params: {
                level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
                direction_slug: specs[0].direction.slug,
                base_slug: cPath === 'vuz' ? undefined : query.base,
                perPage: 'all'
              }
            }
          );
    // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
    const specsItem = Array.isArray(specsItemResult) ? specsItemResult : specsItemResult?.data || [];

    // Гарантируем, что передаем массив в useSortArrayByField
    const specsItemArray = Array.isArray(specsItem) ? specsItem : [];
    storeFilter.specialities = useSortArrayByField(specsItemArray, 'name');
    storeFilter.directionItem = specs[0].direction;
    storeFilter.specialitiesItem = specs[0];
  } else {
    storeFilter.directionItem = null;
    storeFilter.specialitiesItem = null;
  }

  if (query.group) {
    const directionResult = await fetchApiWithQueryClient(
      [...keys.directions, { slug: query.group }],
      endpoints.directions,
      {
        params: { slug: query.group }
      }
    );
    // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
    const direction = Array.isArray(directionResult) ? directionResult : directionResult?.data || [];

    if (!direction.length) {
      throw createError({
        statusCode: 404,
        statusMessage: '--- Specialization Not Found ---',
        fatal: true
      });
    }

    const [resOkso3Result, resOkso6Result] = await Promise.all([
      fetchApiWithQueryClient(
        [
          ...keys.okso3,
          {
            direction_slug: query.group,
            level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
            base_slug: cPath === 'vuz' ? undefined : query.base,
            perPage: 'all'
          }
        ],
        endpoints.okso3,
        {
          params: {
            direction_slug: query.group,
            level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
            base_slug: cPath === 'vuz' ? undefined : query.base,
            perPage: 'all'
          }
        }
      ),
      fetchApiWithQueryClient(
        [
          ...keys.okso6,
          {
            direction_slug: query.group,
            level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
            base_slug: cPath === 'vuz' ? undefined : query.base,
            perPage: 'all'
          }
        ],
        endpoints.okso6,
        {
          params: {
            direction_slug: query.group,
            level_slug: cPath === 'vuz' ? query.level || LEVEL_DEFAULT : 'npo,spo',
            base_slug: cPath === 'vuz' ? undefined : query.base,
            perPage: 'all'
          }
        }
      )
    ]);
    // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
    const resOkso3 = Array.isArray(resOkso3Result) ? resOkso3Result : resOkso3Result?.data || [];
    const resOkso6 = Array.isArray(resOkso6Result) ? resOkso6Result : resOkso6Result?.data || [];
    // Гарантируем, что передаем массив в useSortArrayByField
    const combinedResults = Array.isArray(resOkso3) && Array.isArray(resOkso6) ? [...resOkso3, ...resOkso6] : [];
    storeFilter.specialities = useSortArrayByField(combinedResults, 'name');
  }

  if (!query.group && !query.spec) storeFilter.specialities = [];

  if (!params?.subjectSlug) {
    storeIndex.subject = {};
  }

  if (params?.subjectSlug) {
    const subjectsResult = await fetchApiWithQueryClient(
      [...keys.subjects, { slug: params.subjectSlug }],
      endpoints.subjects,
      {
        params: { slug: params.subjectSlug }
      }
    );
    // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
    const subjects = Array.isArray(subjectsResult) ? subjectsResult : subjectsResult?.data || [];
    const [subject] = subjects || [];

    if (subject) {
      storeIndex.subject = subject || {};
      storeIndex.city = {};
    } else {
      throw createError({
        statusCode: 404,
        message: `Subject ${params?.subjectSlug} Not Found`,
        fatal: true
      });
    }
  } else if (params?.citySlug) {
    if (
      !storeIndex.city ||
      !Object.keys(storeIndex.city).length ||
      (storeIndex.city && params.citySlug !== storeIndex.city?.slug)
    ) {
      const citiesResult = await fetchApiWithQueryClient(
        [...keys.cities, { slug: params.citySlug, with: 'subject' }],
        endpoints.cities,
        {
          params: { slug: params.citySlug, with: 'subject' }
        }
      );
      // Проверяем структуру ответа - может быть { data: [...], meta: {...} } или просто массив
      const cities = Array.isArray(citiesResult) ? citiesResult : citiesResult?.data || [];
      const [city] = cities || [];

      if (city) {
        storeIndex.city = city || {};
      } else {
        throw createError({
          statusCode: 404,
          message: `City ${params?.citySlug} Not Found`,
          fatal: true
        });
      }
    }
  } else if (params.slug) {
    // TODO: вынести из middleware, город должен определятся по организации без доп запроса
    // Пример глубокого URL: /ssuz/college-demo/faculty/f-ads-demo/program/?group=economic
    const organizationData = await fetchApiWithQueryClient(
      [...keys.organizationsBySlug, params.slug, { with: 'city' }],
      `${endpoints.organizationsBySlug}/${params.slug}`,
      {
        params: { with: 'city' }
      }
    );
    // Проверяем структуру ответа - может быть { data: {...}, meta: {...} } или просто объект
    const organization = organizationData?.data || organizationData;
    if (organization) storeIndex.city = organization.city || {};
  } else {
    const convertPath = (path) => path.split('/').slice(0, 3).join('/');

    if (convertPath(from.path) !== convertPath(to.path)) {
      storeIndex.city = {};
      storeIndex.subject = {};
    }
  }

  for (const key in storeFilter.params) {
    if (query[key]) {
      storeFilter.params[key] = query[key];
    } else {
      storeFilter.params[key] = undefined;
    }
  }

  storeIndex.path = to.path.length > 1 && to.path !== '//' ? to.path.split('/')[1] : '';
});
