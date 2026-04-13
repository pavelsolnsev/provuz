<template>
  <div>
    <TheHeader />
    <SMain>
      <slot></slot>
    </SMain>
    <TheFooter />

    <ClientOnly>
      <Teleport to="body">
        <ModalLead v-if="showModal" :open="showModal" @close-lend="showModal = false" />
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script setup>
import SMain from '~/components/_ui/s-main.vue';

const storeIndex = useIndexStore();
const showModal = ref(false);

watch(
  () => storeIndex.isOpenLendModal,
  (v) => {
    if (v) {
      showModal.value = true;
    }
  }
);
</script>
