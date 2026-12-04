<template>
  <div class="app-background">
    <h1>{{ t('app.title')}}</h1>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<style scoped>
.app-background {
  min-height: 100vh;
  width: 100%;
  margin: 0;
}
</style>