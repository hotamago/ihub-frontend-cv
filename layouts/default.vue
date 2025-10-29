<script setup lang="ts">
import TheHeader from "~/components/layout/TheHeader.vue";
import TheFooter from "~/components/layout/TheFooter.vue";
import ToastContainer from "~/components/global/ToastContainer.vue";
import LoadingContainer from "~/components/global/LoadingContainer.vue";

const title = ref(
  "Ihub network"
);
useHead({
  meta: [{ content: title }],
  titleTemplate: (titleChunk: string | undefined) => {
    return titleChunk
      ? `${titleChunk} - Ihub network`
      : "Ihub network";
  },
});
</script>

<template>
  <v-locale-provider>
    <v-app>
      <TheHeader />
      <!-- <LayoutFullMain /> -->
      <NuxtPage />
      <LoadingContainer />
      <ToastContainer />
      <TheFooter />
    </v-app>
  </v-locale-provider>
</template>
