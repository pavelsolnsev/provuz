import useApi from '@/composables/api/_client';
import endpoints from '@/shared/api/endpoints';
import keys from '@/shared/api/keys';
import { useQueryClient } from '@tanstack/vue-query';

export default defineNuxtRouteMiddleware(async (to) => {
  const { params, query: routeQuery, hash } = to;

  if (!params?.slug && !params?.slugFac) return;

  const slugToCheck = params.slugFac || params.slug;

  if (!slugToCheck) return;

  const queryClient = useQueryClient();
  const queryKey = [...keys.organizationsByOldSlug, slugToCheck];
  let result = queryClient.getQueryData(queryKey);

  if (result === undefined) {
    try {
      const res = await useApi()(`${endpoints.organizationsByOldSlug}/${slugToCheck}`);
      result = res?.data || null;
    } catch {
      result = null;
    }
    queryClient.setQueryData(queryKey, result);
  }

  if (!result?.slug || result.slug === slugToCheck) return;

  const pathArray = to.path.split('/').filter((n) => n);
  const index = pathArray.findIndex((i) => i === slugToCheck);

  if (index === -1) return;

  pathArray.splice(index, 1, result.slug);
  const newPath = '/' + pathArray.join('/') + '/';

  return navigateTo({ path: newPath, query: routeQuery, hash }, { redirectCode: 301 });
});
