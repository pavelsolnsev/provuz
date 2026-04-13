import endpoints from '@/shared/api/endpoints';
import keys from '@/shared/api/keys';
import useApiQueryClient from '@/composables/useApiQueryClient';
const { fetchApiWithQueryClient } = useApiQueryClient();

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.client) return;
  const { query, hash } = to;

  const pathArray = to.path.split('/').filter((n) => n);
  const allowedAfterSpec = ['ege'];

  if (
    pathArray.includes('spec') &&
    pathArray[pathArray.length - 1] !== 'spec' &&
    pathArray[pathArray.length - 1] !== '' &&
    !allowedAfterSpec.includes(pathArray[pathArray.length - 1])
  ) {
    const newArray = pathArray.slice(0, pathArray.length - 1);

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray.includes('map')) {
    const newArray = pathArray.filter((i) => i !== 'map');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray.includes('rating')) {
    const newArray = pathArray.filter((i) => i !== 'rating');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray.includes('near')) {
    const newArray = pathArray.filter((i) => i !== 'near');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray[1] === 'opendoors' && (pathArray[2] === 'region' || pathArray[2] === 'city')) {
    const newArray = pathArray.filter((i) => i !== 'opendoors');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    nextPath += 'opendoors/';

    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray.includes('gosudarstvennye')) {
    const newArray = pathArray.filter((i) => i !== 'gosudarstvennye');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const newQuery = {
      state: 'y'
    };

    const nextRoute = { path: nextPath, query: { ...query, ...newQuery }, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray.includes('budgetnye')) {
    const newArray = pathArray.filter((i) => i !== 'budgetnye');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const newQuery = {
      budget: 'y'
    };

    const nextRoute = { path: nextPath, query: { ...query, ...newQuery }, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  if (pathArray.includes('distance-learning')) {
    const newArray = pathArray.filter((i) => i !== 'distance-learning');

    let nextPath = '/';

    newArray.forEach((item) => {
      nextPath += `${item}/`;
    });

    const newQuery = {
      form: 'dist'
    };

    const nextRoute = { path: nextPath, query: { ...query, ...newQuery }, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }

  const existingPath = ['program', 'ege', 'spec', 'faculty', 'contacts'];

  if (
    pathArray[0] === 'vuz' &&
    pathArray[1] &&
    !['region', 'city'].includes(pathArray[1]) &&
    pathArray[2] &&
    !existingPath.includes(pathArray[2])
  ) {
    try {
      const result = await fetchApiWithQueryClient(
        [...keys.organizationsBySlug, pathArray[1]],
        `${endpoints.organizationsBySlug}/${pathArray[1]}`
      );

      if (!result) return;

      const nextPath = `/${pathArray[0]}/${pathArray[1]}/`;

      const nextRoute = { path: nextPath, query, hash };
      return navigateTo(nextRoute, { redirectCode: 301 });
    } catch (error) {
      console.error('Error fetching organization:', error);
      return;
    }
  }

  if (pathArray[3] === 'page') {
    const nextPath = `/${pathArray[0]}/${pathArray[1]}/${pathArray[2]}/`;

    const nextRoute = { path: nextPath, query, hash };
    return navigateTo(nextRoute, { redirectCode: 301 });
  }
});
