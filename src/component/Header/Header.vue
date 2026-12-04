<template>
  <header class="header">
    <div class="header__inner">
      <!-- Logo -->
      <RouterLink to="/" class="logo" aria-label="Trollais – Accueil">
        <svg
            class="logo__mark"
            viewBox="0 0 36 36"
            width="36"
            height="36"
            aria-hidden="true"
        >
          <rect width="36" height="36" rx="9" fill="#0A0A0A" />
          <!-- Barre du T -->
          <rect x="8" y="9" width="20" height="5" rx="2.5" fill="#FFFFFF" />
          <!-- Jambe du T -->
          <rect x="15.5" y="16" width="5" height="12" rx="2.5" fill="#FFFFFF" />
          <!-- Petite carte "tâche" -->
          <rect x="23" y="18" width="5" height="5" rx="1.5" fill="#2563EB" />
        </svg>
        <span class="logo__text">Trollais</span>
      </RouterLink>

      <!-- Navigation -->
      <nav class="nav">
        <RouterLink to="/" class="nav__link">
          <font-awesome-icon icon="house" class="nav__icon" />
          <span class="nav__label">{{ t('common.home') }}</span>
        </RouterLink>
        <RouterLink to="/myTasks" class="nav__link">
          <font-awesome-icon icon="list-check" class="nav__icon" />
          <span class="nav__label">{{ t('common.tasks') }}</span>
        </RouterLink>
        <RouterLink to="/myTabs" class="nav__link">
          <font-awesome-icon icon="layer-group" class="nav__icon" />
          <span class="nav__label">{{ t('common.myTabs') }}</span>
        </RouterLink>
      </nav>

      <div class="divider" aria-hidden="true"></div>

      <!-- Langue -->
      <AppButton
          :flag="locale === 'fr' ? 'gb' : 'fr'"
          :label="locale === 'fr' ? 'EN' : 'FR'"
          @click="toggleLanguage"
      />
    </div>
  </header>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppButton from '@/component/Button/Change/ChangeButton.vue'

const { t, locale } = useI18n()

function toggleLanguage() {
  locale.value = locale.value === 'fr' ? 'en' : 'fr'
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--surface) 85%, transparent);
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid var(--border);
}

.header__inner {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 64px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ---------- Logo ---------- */
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
}

.logo__mark {
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.logo:hover .logo__mark {
  transform: rotate(-6deg);
}

.logo__text {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

/* ---------- Navigation ---------- */
.nav {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  color: var(--text-muted);
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav__icon {
  font-size: 0.85rem;
}

.nav__link:hover {
  background: var(--bg);
  color: var(--text);
}

.nav__link.router-link-exact-active {
  background: var(--accent-soft);
  color: var(--accent);
}

.nav__link:focus-visible,
.logo:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ---------- Séparateur ---------- */
.divider {
  width: 1px;
  height: 24px;
  background: var(--border);
}

/* ---------- Mobile ---------- */
@media (max-width: 640px) {
  .header__inner {
    padding: 0 16px;
    gap: 10px;
  }

  .nav__label {
    display: none;
  }

  .nav__link {
    padding: 10px;
  }
}
</style>