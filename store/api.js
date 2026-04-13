export const useApiStore = defineStore('api', {
  state: () => {
    return {
      listingData: null,
      listingMeta: null,
      promoData: null,
      promoAboveListData: null,
      programsData: null,
      programsMeta: null,
      organizationData: null,
      organizationCardPageSpecialitiesData: null,
      monitoringsData: null,
      accreditationsData: null,
      licensesData: null,
      officesData: null,
      facultiesData: null,
      facultiesMeta: null,
      organizationSpecialitiesData: null,
      organizationEventsData: null,
      galleryData: null,
      facultyData: null,
      facultySpecialitiesData: null,
      eventsData: null,
      organizationProgramsData: null,
      facultyProgramsData: null,
      examsData: null,
      programsExamsData: null,
      professions: null,
      professionsBySlug: null,
      professionCategories: null,
      organizationsByExamPage: null,
      promoCampaigns: null,
      specialitiesByExamPage: null
      // promoSlugData: null
    };
  }
});
