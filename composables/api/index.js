import useApi from '@/composables/api/_client';

import keys from '@/shared/api/keys';
import endpoints from '@/shared/api/endpoints';

import { useQuery, useMutation } from '@tanstack/vue-query';
import { useApiStore } from '@/store/api';
import { storeToRefs } from 'pinia';
import { useToken } from '@/composables/useToken';
import useSortArrayByField from '@/composables/useSortArrayByField';

export const useApiFilterDisOrganizations = (params) => {
  const api = endpoints.filtersDisOrganizations;

  const query = useQuery({
    queryKey: [...keys.filtersDisOrganizations, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res),
    select: (data) => {
      return data.data.result;
    },
    api,
    params
  });

  return query;
};

export const useApiFilterDisOrganizationsSpecialities = (params) => {
  const api = endpoints.filtersDisOrganizationSpecialities;

  const query = useQuery({
    queryKey: [...keys.filtersDisOrganizationSpecialities, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res),
    select: (data) => {
      const result = {
        ...data.data.result,
        exam_id: data.data.result?.exam_id
      };
      return result;
    },
    api,
    params
  });

  return query;
};

export const useApiFilterDisSpecialities = (params) => {
  const api = endpoints.filtersDisSpecialities;

  const query = useQuery({
    queryKey: [...keys.filtersDisSpecialities, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res),
    select: (data) => {
      const result = data.data.result;
      return result;
    },
    api,
    params
  });

  return query;
};

export const useApiPromoCampaignsListItem = (params) => {
  const api = endpoints.promoCampaignsListItem;
  const { promoData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: keys.promoCampaignsListItem,
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    staleTime: 0,
    cacheTime: 0,
    select: (data) => {
      promoData.value = useSortArrayByField(data.data.promos, 'id');
      return useSortArrayByField(data.data.promos, 'id');
    },
    api,
    params
  });

  return query;
};

export const useApiPromoCampaignsAboveList = (params) => {
  const api = endpoints.promoCampaignsAboveList;
  const { promoAboveListData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.promoCampaignsAboveList, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    // staleTime: 0,
    // cacheTime: 0,
    select: (data) => {
      promoAboveListData.value = useSortArrayByField(data.data.promos, 'id');
      return useSortArrayByField(data.data.promos, 'id');
    },
    api,
    params
  });

  return query;
};

export const useApiMainListingPage = (params, isEnabled = true) => {
  const api = endpoints.mainListingPage;
  const { listingData, listingMeta } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.mainListingPage, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      listingData.value = data.data;
      listingMeta.value = data.meta;
      return data;
    },
    enabled: isEnabled,
    api,
    params
  });

  return query;
};

export const useApiProgramsPage = (params) => {
  const api = endpoints.programsPage;
  const { programsData, programsMeta } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.programsPage, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      programsData.value = data.data;
      programsMeta.value = data.meta;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiOrganizationCardPage = (slug, params) => {
  const api = endpoints.organizationCardPage + '/' + slug;
  const { organizationData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizationCardPage, slug, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      organizationData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiFacultyCardPage = (slug, params) => {
  const api = endpoints.facultyCardPage + '/' + slug;
  const { facultyData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.facultyCardPage, slug, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      facultyData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiOrganizationCardPageSpecialities = (slug, params) => {
  const api = endpoints.organizationCardPageSpecialities + '/' + slug + '/specialities';
  const { organizationCardPageSpecialitiesData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizationCardPageSpecialities, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      organizationCardPageSpecialitiesData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiMonitorings = (params) => {
  const api = endpoints.monitorings;
  const { monitoringsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.monitorings, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      monitoringsData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiAccreditations = (params) => {
  const api = endpoints.accreditations;
  const { accreditationsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.accreditations, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      accreditationsData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiLicenses = (params) => {
  const api = endpoints.licenses;
  const { licensesData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.licenses, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      licensesData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiOffices = (params) => {
  const api = endpoints.admissionOffices;
  const { officesData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.admissionOffices, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      officesData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiFaculties = (params) => {
  const api = endpoints.organizations;
  const { facultiesData, facultiesMeta } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizations, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      facultiesData.value = data.data;
      facultiesMeta.value = data.meta;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiOrganizationSpecialities = (params) => {
  const api = endpoints.organizationSpecialities;
  const { organizationSpecialitiesData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizationSpecialities, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      organizationSpecialitiesData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiFacultySpecialities = (params) => {
  const api = endpoints.organizationSpecialities;
  const { facultySpecialitiesData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.facultySpecialities, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      facultySpecialitiesData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiOrganizationPrograms = (params) => {
  const api = endpoints.organizationSpecialities;
  const { organizationProgramsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizationPrograms, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      organizationProgramsData.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiFacultyPrograms = (params) => {
  const api = endpoints.organizationSpecialities;
  const { facultyProgramsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.facultyPrograms, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      facultyProgramsData.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiOrganizationEvents = (params) => {
  const api = endpoints.organizationEvents;
  const { organizationEventsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizationEvents, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      organizationEventsData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiFiles = (params) => {
  const api = endpoints.files;
  const { galleryData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.files, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      galleryData.value = data.data;
      return data.data;
    },
    api,
    params
  });

  return query;
};

export const useApiEventsPage = (params) => {
  const api = endpoints.eventsPage;
  const { eventsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.eventsPage, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      eventsData.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiNeuroConsulter = () => {
  const api = endpoints.neuroConsulter;

  return useMutation({
    mutationKey: keys.neuroConsulter,
    mutationFn: (body) => {
      return useApi()(api, { method: 'post', body }).then((res) => res);
    },
    api
  });
};
export const useApiExams = (params) => {
  const api = endpoints.exams;
  const { examsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.exams, params],
    queryFn: () => useApi()(api, { params: params ? params.value : undefined }).then((res) => res),
    select: ({ data }) => {
      examsData.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiProgramsExams = (params) => {
  const api = endpoints.programsExams;
  const { programsExamsData } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.programsExams, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      programsExamsData.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiOrganizationsByExams = (params) => {
  const api = endpoints.organizationsByExamPage;
  const { organizationsByExamPage } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.organizationsByExamPage, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      organizationsByExamPage.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiSpecialitiesByExamPage = (params) => {
  const api = endpoints.specialitiesByExamPage;
  const { specialitiesByExamPage } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.specialitiesByExamPage, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      specialitiesByExamPage.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiPromoCampaigns = (type, params, isEnabled) => {
  // Валидация параметров
  if (!type || typeof type !== 'string') {
    throw new Error('type must be a non-empty string');
  }

  if (!params || typeof params !== 'object') {
    throw new Error('params must be an object');
  }

  const api = endpoints.promoCampaigns + `/${type}`;
  const apiStore = useApiStore();
  const { promoCampaigns } = storeToRefs(apiStore);

  // Ключ включает organization_type для разделения university/college
  const orgType = params?.value?.['filters[organization_type]'] || 'default';
  const ssrPromos = useState(`ssr-promos-${type}-${orgType}`, () => null);

  const query = useQuery({
    queryKey: ['promo-campaigns', type, params],
    queryFn: async () => {
      const response = await useApi()(api, { params: params.value });
      return response;
    },
    initialData: () => {
      // На клиенте используем данные из useState (синхронизированные через SSR payload)
      if (import.meta.client && ssrPromos.value) {
        return { promos: ssrPromos.value };
      }
      return undefined;
    },
    select: (data) => {
      const promos = useSortArrayByField(data?.data?.promos || data?.promos || [], 'id');

      // Сохраняем данные в одном месте для SSR синхронизации
      ssrPromos.value = promos;
      promoCampaigns.value = promos;

      return { promos };
    },
    enabled: isEnabled,
    // Используем стандартные настройки из nuxt.config.ts
    api,
    params
  });

  return query;
};

export const useApiProfessionCategories = (params) => {
  const api = endpoints.professionCategories;
  const { professionCategories } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.professionCategories, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      professionCategories.value = data.data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiProfessions = (params) => {
  const api = endpoints.professions;
  const { professions } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.professions, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      professions.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiProfessionsBySlug = (slug, params) => {
  const api = endpoints.professionsBySlug + `/${slug}`;
  const { professionsBySlug } = storeToRefs(useApiStore());

  const query = useQuery({
    queryKey: [...keys.professionsBySlug, params, slug],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => {
      professionsBySlug.value = data;
      return data;
    },
    api,
    params
  });

  return query;
};

export const useApiArticles = (params) => {
  const api = endpoints.articles;

  const query = useQuery({
    queryKey: [...keys.articles, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => data,
    api,
    params
  });

  return query;
};

export const useApiJournalArticles = (params) => {
  const api = endpoints.articles;

  const query = useQuery({
    queryKey: [...keys.journalArticles, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => data,
    api,
    params
  });

  return query;
};

export const useApiBlogArticles = (params) => {
  const api = endpoints.articles;

  const query = useQuery({
    queryKey: [...keys.blogArticles, params],
    queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
    select: (data) => data,
    api,
    params
  });

  return query;
};

// export const useApiPromoBySlug = async (options, useSuspense = true) => {
//   const api = endpoints.promosBySlug;
//   const params = ref({ ...options });
//   const { promoSlugData } = storeToRefs(useApiStore());

//   const query = useQuery({
//     queryKey: [...keys.promosBySlug, params],
//     queryFn: () => useApi()(api, { params: params.value }).then((res) => res),
//     select: (data) => {
//       promoSlugData.value = data;
//       return data;
//     },
//     enabled: useSuspense,
//     api,
//     params
//   });

//   if (useSuspense) {
//     await query.suspense();
//   }

//   return query;
// };

export const useApiAdvertisersId = (id, params) => {
  const api = endpoints.advertisers + `/${id}`;

  const query = useQuery({
    queryKey: [...keys.advertisers, id, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiArticleCategories = (params) => {
  const api = endpoints.articleCategories;

  const query = useQuery({
    queryKey: [...keys.articleCategories, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiArticleSlug = (slug, params) => {
  const api = endpoints.articlesBySlug + `/${slug}`;

  const query = useQuery({
    queryKey: [...keys.articlesBySlug, slug, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiBlogArticleSlug = (slug, params) => {
  const api = endpoints.articlesBySlug + `/${slug}`;

  const query = useQuery({
    queryKey: [...keys.blogArticlesBySlug, slug, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiJournalArticleSlug = (slug, params) => {
  const api = endpoints.articlesBySlug + `/${slug}`;

  const query = useQuery({
    queryKey: [...keys.journalArticlesBySlug, slug, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiCities = (params) => {
  const api = endpoints.cities;

  const query = useQuery({
    queryKey: [...keys.cities, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiDirections = (params) => {
  const api = endpoints.directions;

  const query = useQuery({
    queryKey: [...keys.directions, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiLevels = (params) => {
  const api = endpoints.levels;

  const query = useQuery({
    queryKey: [...keys.levels, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiOkso3 = (params) => {
  const api = endpoints.okso3;

  const query = useQuery({
    queryKey: [...keys.okso3, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiOkso6 = (params) => {
  const api = endpoints.okso6;

  const query = useQuery({
    queryKey: [...keys.okso6, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiOrganizationBySlug = (slug, params) => {
  const api = endpoints.organizationsBySlug + `/${slug}`;

  const query = useQuery({
    queryKey: [...keys.organizationsBySlug, slug, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiPromoBySlug = (slug, params) => {
  const api = endpoints.promosBySlug + `/${slug}`;

  const query = useQuery({
    queryKey: [...keys.promosBySlug, slug, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiQuiz = (type, params) => {
  const api = endpoints.quizData + `/${type}`;

  const query = useQuery({
    queryKey: [...keys.quizData, type, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiPutQuizData = () => {
  const api = endpoints.quizData;

  return useMutation({
    mutationKey: [...keys.putQuizData, 'put'],
    mutationFn: ({ quizId, body, params }) => {
      return useApi()(api + `/${quizId}`, {
        method: 'PUT',
        body,
        params
      }).then((res) => {
        // При 429 сервер возвращает { statusCode: 429, data: ... }
        if (res?.statusCode === 429) {
          return res;
        }
        return res?.data;
      });
    },
    api
  });
};

export const useApiSpecialitiesPage = (params) => {
  const api = endpoints.specialitiesPage;

  const query = useQuery({
    queryKey: [...keys.specialitiesPage, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res),
    select: (data) => {
      return { data: data.data, meta: data.meta };
    },
    api,
    params
  });

  return query;
};

export const useApiSubjects = (params) => {
  const api = endpoints.subjects;

  const query = useQuery({
    queryKey: [...keys.subjects, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res.data),
    api,
    params
  });

  return query;
};

export const useApiOrganizations = (params) => {
  const api = endpoints.organizations;

  const query = useQuery({
    queryKey: [...keys.organizations, params],
    queryFn: () => useApi()(api, { params: params?.value }).then((res) => res),
    select: (data) => {
      return { data: data.data, meta: data.meta };
    },
    api,
    params
  });

  return query;
};

export const useApiUser = (tokenParam, isEnabled = true) => {
  const api = endpoints.clients + '/me';
  const { token } = useToken();
  const tokenComputed = computed(() => token.value || tokenParam.value);

  const query = useQuery({
    queryKey: [...keys.clients, 'me', tokenComputed],
    queryFn: () => {
      if (!tokenComputed.value) {
        return null;
      }

      return useApi()(api, {
        headers: {
          Authorization: `Bearer ${tokenComputed.value}`
        }
      }).then((res) => res.data);
    },
    enabled: isEnabled,
    api
  });

  return query;
};

export const useApiPutUser = () => {
  const api = endpoints.clients + '/me';
  const { token } = useToken();

  return useMutation({
    mutationKey: [...keys.clients, 'me', 'put'],
    mutationFn: (body) => {
      if (!token.value) {
        return null;
      }

      return useApi()(api, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token.value}`
        },
        body
      }).then((res) => res.data);
    },
    api
  });
};

export const useApiDeleteUser = () => {
  const api = endpoints.clients + '/me';
  const { token } = useToken();

  return useMutation({
    mutationKey: [...keys.clients, 'me', 'delete'],
    mutationFn: (body) => {
      if (!token.value) {
        return null;
      }

      return useApi()(api, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token.value}`
        },
        body
      }).then((res) => res.data);
    },
    api
  });
};

export const useApiPostAuth = () => {
  const api = endpoints.clients + '/login';

  return useMutation({
    mutationKey: [...keys.clients, 'login'],
    mutationFn: (body) => {
      return useApi()(api, {
        method: 'POST',
        body
      });
    },
    api
  });
};

export const useApiPostAuthWithOpts = () => {
  const api = endpoints.clients + '/login';

  return useMutation({
    mutationKey: [...keys.clients, 'login'],
    mutationFn: ({ body, ...options }) => {
      return useApi()(api, {
        method: 'POST',
        body,
        ...options
      });
    },
    api
  });
};

export const useApiPostAuthCode = () => {
  const api = endpoints.clients + '/code';

  return useMutation({
    mutationKey: [...keys.clients, 'code'],
    mutationFn: (body) => {
      return useApi()(api, {
        method: 'POST',
        body
      }).then((res) => res.data);
    },
    api
  });
};

export const useApiPostLeads = () => {
  const api = endpoints.leads;

  return useMutation({
    mutationKey: [...keys.leads],
    mutationFn: ({ params, body }) => {
      return useApi()(api, {
        method: 'POST',
        params,
        body
      }).then((res) => {
        // При 429 сервер возвращает { statusCode: 429, data: ... }
        if (res?.statusCode === 429) {
          return res;
        }
        return res?.data;
      });
    },
    api
  });
};

export const useApiPostArticleVote = () => {
  const api = endpoints.articles;

  return useMutation({
    mutationKey: [...keys.articles, 'vote'],
    mutationFn: ({ id, body }) => {
      return useApi()(api + `/${id}/vote`, {
        method: 'POST',
        body
      }).then((res) => {
        return { data: res.data, vote_counts: res.vote_counts };
      });
    },
    api
  });
};

export const useApiOrganizationsByOldSlug = (slug) => {
  const api = endpoints.organizationsByOldSlug + `/${slug}`;

  const query = useQuery({
    queryKey: [...keys.organizationsByOldSlug, slug],
    queryFn: () => useApi()(api).then((res) => res?.data || null),
    // throwOnError: false, // Не выбрасываем ошибки
    api,
    slug
  });

  return { query };
};
