<template>
  <div class="app">
    <header class="app-header">
      <div class="header-inner">
        <h1>{{ $t('appTitle') }}</h1>
        <p class="header-subtitle">{{ $t('tagline') }}</p>
        <button class="lang-btn" @click="toggleLang">{{ currentLocale === 'pt' ? 'EN' : 'PT' }}</button>
      </div>
    </header>

    <main class="app-main">
      <div class="filter-bar">
        <span class="filter-label">{{ $t('filterByCity') }}</span>
        <div class="filter-tabs">
          <button
            v-for="tab in cityTabs"
            :key="tab.key"
            class="filter-tab"
            :class="['tab-' + tab.key.toLowerCase(), { active: selectedCity === tab.key }]"
            @click="selectCity(tab.key)"
          >
            {{ tab.label }}
            <span class="tab-count">{{ tab.count }}</span>
          </button>
        </div>
      </div>

      <div class="results-info">
        <strong>{{ filteredPizzerias.length }}</strong> {{ $t('resultsFor') }}
        {{ selectedCityLabel }}
      </div>

      <div v-if="paginatedPizzerias.length" class="pizzerias-grid">
        <PizzeriaCard
          v-for="pizzeria in paginatedPizzerias"
          :key="pizzeria.id"
          :pizzeria="pizzeria"
        />
      </div>
      <p v-else class="no-results">{{ $t('noResults') }}</p>

      <nav v-if="totalPages > 1" class="pagination">
        <button class="page-btn" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)">
          ‹ {{ $t('prev') }}
        </button>
        <button
          v-for="n in totalPages"
          :key="n"
          class="page-num"
          :class="{ active: n === currentPage }"
          @click="goToPage(n)"
        >
          {{ n }}
        </button>
        <button class="page-btn" :disabled="currentPage === totalPages" @click="goToPage(currentPage + 1)">
          {{ $t('next') }} ›
        </button>
      </nav>
    </main>

    <footer class="app-footer">
      <p>{{ $t('appTitle') }} · {{ $t('footer') }}</p>
    </footer>
  </div>
</template>

<script>
import PizzeriaCard from '@/components/pizzerias/PizzeriaCard.vue'
import { pizzerias } from '@/stores/pizzerias'
import { i18n } from '@/i18n'

export default {
  components: {
    PizzeriaCard
  },
  data() {
    return {
      selectedCity: 'ALL',
      currentPage: 1,
      pageSize: 12
    }
  },
  computed: {
    currentLocale() {
      return i18n.global.locale.value
    },
    cityTabs() {
      return [
        { key: 'ALL', label: this.$t('cityAll'), count: pizzerias.length },
        { key: 'RJ', label: this.$t('cityRio'), count: this.countByState('RJ') },
        { key: 'SP', label: this.$t('citySp'), count: this.countByState('SP') },
        { key: 'NY', label: this.$t('cityNy'), count: this.countByState('NY') }
      ]
    },
    filteredPizzerias() {
      if (this.selectedCity === 'ALL') return pizzerias
      return pizzerias.filter((p) => p.state === this.selectedCity)
    },
    totalPages() {
      return Math.max(1, Math.ceil(this.filteredPizzerias.length / this.pageSize))
    },
    paginatedPizzerias() {
      const start = (this.currentPage - 1) * this.pageSize
      return this.filteredPizzerias.slice(start, start + this.pageSize)
    },
    selectedCityLabel() {
      const tab = this.cityTabs.find((t) => t.key === this.selectedCity)
      return tab ? tab.label : ''
    }
  },
  methods: {
    countByState(state) {
      return pizzerias.filter((p) => p.state === state).length
    },
    selectCity(key) {
      this.selectedCity = key
      this.currentPage = 1
      this.scrollToList()
    },
    goToPage(page) {
      const clamped = Math.min(Math.max(1, page), this.totalPages)
      if (clamped === this.currentPage) return
      this.currentPage = clamped
      this.scrollToList()
    },
    scrollToList() {
      const el = this.$el && this.$el.querySelector('.filter-bar')
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    toggleLang() {
      i18n.global.locale.value = this.currentLocale === 'pt' ? 'en' : 'pt'
    }
  }
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #ff6e40 0%, #f5a623 55%, #ffd166 100%);
  padding-bottom: 0;
  overflow-x: hidden;
}

.app-header {
  padding: 2.2rem 1rem 1.6rem;
  text-align: center;
}

.header-inner {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
}

.app-header h1 {
  margin: 0;
  font-size: 2.8rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.02em;
  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.25);
}

.header-subtitle {
  margin: 0.4rem 0 0;
  color: #fff5e6;
  font-size: 1.05rem;
}

.lang-btn {
  position: absolute;
  top: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.9);
  color: #ff6e40;
  border: none;
  font-weight: 700;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
}
.lang-btn:hover { background: #fff; }

.app-main {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.2rem 2.5rem;
}

.filter-bar {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 1rem 1.2rem;
  margin-bottom: 1.2rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.filter-label {
  font-weight: 700;
  color: #2c3e50;
  font-size: 0.95rem;
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.filter-tab {
  border: 2px solid transparent;
  background: #f2f4f7;
  color: #2c3e50;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  transition: all 0.2s ease;
}

.filter-tab:hover { background: #e6ebf1; }

.filter-tab.active { color: #fff; }
.tab-all.active { background: #ff6e40; }
.tab-rj.active { background: #00a86b; }
.tab-sp.active { background: #ff8c00; }
.tab-ny.active { background: #e63946; }

.tab-count {
  background: rgba(0, 0, 0, 0.12);
  padding: 0.05rem 0.45rem;
  border-radius: 999px;
  font-size: 0.75rem;
}
.filter-tab.active .tab-count { background: rgba(255, 255, 255, 0.28); }

.results-info {
  color: #ffffff;
  font-size: 0.95rem;
  margin: 0 0 1rem 0.3rem;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
}
.results-info strong { color: #fff; }

.pizzerias-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 1.2rem;
}

.no-results {
  text-align: center;
  color: #fff;
  font-size: 1.1rem;
  padding: 3rem 0;
}

.pagination {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.4rem;
  margin-top: 2rem;
}

.page-btn,
.page-num {
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: #2c3e50;
  font-weight: 600;
  padding: 0.5rem 0.85rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.18s ease;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.page-num { min-width: 40px; }

.page-btn:hover:not(:disabled),
.page-num:hover { background: #fff; transform: translateY(-2px); }

.page-num.active {
  background: #2c3e50;
  color: #fff;
}

.page-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.app-footer {
  background: #2c3e50;
  color: #cfd8dc;
  text-align: center;
  padding: 1.4rem;
}
.app-footer p { margin: 0; font-size: 0.85rem; }

@media (max-width: 520px) {
  .pizzerias-grid { grid-template-columns: 1fr; }
  .app-header h1 { font-size: 2rem; }
}
</style>
