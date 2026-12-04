<template>
  <Header />
  <RouterView />
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Header from "@/component/Header/Header.vue";
import { RouterView } from 'vue-router'
const { t } = useI18n()
</script>

<style scoped>
</style>