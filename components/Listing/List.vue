<template>
  <div v-if="items?.length" class="listing-list">
    <div class="listing-list__promo">
      <ASkeleton v-if="pendingPromo" class="listing-list__promo-skeleton" />
      <PromoMini
        v-else-if="props.promos[0]"
        :key="`promo-${props.promos[0].id || 0}-1`"
        :reach-goal="isCardEge ? 'ege_tgb_1' : 'tgb_1'"
        :reach-goal-success="isCardEge ? 'ege_tgb_1_success' : 'tgb_1_success'"
        :data="props.promos[0]"
        @click="handleCLickPromo(props.promos[0])"
      />
    </div>
    <div class="listing-list__promo">
      <ASkeleton v-if="pendingPromo" class="listing-list__promo-skeleton" />
      <PromoMini
        v-else-if="props.promos[1]"
        :key="`promo-${props.promos[1].id || 0}-2`"
        :reach-goal="isCardEge ? 'ege_tgb_2' : 'tgb_2'"
        :reach-goal-success="isCardEge ? 'ege_tgb_2_success' : 'tgb_2_success'"
        :data="props.promos[1]"
        @click="handleCLickPromo(props.promos[1])"
      />
    </div>
    <div class="listing-list__promo">
      <ASkeleton v-if="pendingPromo" class="listing-list__promo-skeleton" />
      <PromoMini
        v-else-if="props.promos[2]"
        :key="`promo-${props.promos[2].id || 0}-3`"
        :reach-goal="isCardEge ? 'ege_tgb_3' : 'tgb_3'"
        :reach-goal-success="isCardEge ? 'ege_tgb_3_success' : 'tgb_3_success'"
        :data="props.promos[2]"
        @click="handleCLickPromo(props.promos[2])"
      />
    </div>
    <template v-for="(item, index) in items" :key="item">
      <div class="listing-list__item">
        <ListingCard :data="item" :is-ege="isCardEge" />
      </div>
      <div v-if="index === 2 && showQuiz" class="listing-list__quiz">
        <QuizInline />
      </div>
    </template>
  </div>
</template>

<script setup>
import ASkeleton from '~/components/_ui/a-skeleton.vue';
import QuizInline from '~/components/QuizInline.vue';

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: true
  },
  promos: {
    type: Array,
    default: () => []
  },
  pending: {
    type: Boolean,
    default: true
  },
  pendingPromo: {
    type: Boolean,
    default: true
  },
  isCardEge: {
    type: Boolean,
    default: false
  },
  showQuiz: {
    type: Boolean,
    default: true
  }
});

const promoParams = ref(null);

const showPromoModal = ref(false);
const handleCLickPromo = async (promo) => {
  promoParams.value = { slug: promo.slug };
  showPromoModal.value = true;
};
</script>

<style lang="scss" scoped>
.listing-list {
  gap: to-rem(16);
  display: flex;
  flex-direction: column;
  margin-bottom: to-rem(24);

  &__promo {
    &-skeleton {
      width: 100%;
      height: to-rem(120);
      border-radius: var(--border-radius-x2);
    }
  }

  &__quiz {
    margin-top: to-rem(8);
  }
}
</style>
