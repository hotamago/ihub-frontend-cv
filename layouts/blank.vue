// ===============================|| Blank Layout ||=============================== //
<script setup lang="ts">
import ToastContainer from "~/components/global/ToastContainer.vue";
import LoadingContainer from "~/components/global/LoadingContainer.vue";
</script>
<template>
  <v-app>
    <NuxtPage />
    <ToastContainer />
    <LoadingContainer />
  </v-app>
</template>
