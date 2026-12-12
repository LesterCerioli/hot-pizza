<template>
  <div class="app">
    <header class="app-header">
      <h1>{{ $t('appTitle') }}</h1>
    </header>
    
    <main class="app-main">
      <PizzeriaList :pizzerias="pizzerias" @open-details="handleOpenDetails" />
    </main>
    
    <footer class="app-footer">
      <p>2024 Hot Pizza - All rights reserved</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { pizzerias } from '@/stores/pizzerias'
import PizzeriaList from '@/components/pizzerias/PizzeriaList.vue'

const emit = defineEmits(['open-details'])

function handleOpenDetails(pizzeriaId: string) {
  const pizzeria = pizzerias.find(p => p.id === pizzeriaId)
  if (pizzeria) {
    console.log('Opening pizzeria details:', pizzeria)
  }
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  font-family: system-ui, -apple-system, sans-serif;
}

.app-header {
  background: #ff3e00;
  color: white;
  padding: 1rem 2rem;
  text-align: center;
}

.app-header h1 {
  margin: 0;
  font-size: 1.5rem;
}

.app-main {
  padding: 2rem;
}

.app-footer {
  background: #f5f5f5;
  padding: 1rem 2rem;
  text-align: center;
  margin-top: 2rem;
  font-size: 0.875rem;
  color: #666;
}

.pizzerias-section {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.section-subtitle {
  color: #666;
  margin-bottom: 2rem;
}

.pizzerias-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.no-results {
  text-align: center;
  padding: 2rem;
  color: #666;
  grid-column: 1 / -1;
}

.pizzeria-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s;
}

.pizzeria-card:hover {
  transform: translateY(-4px);
}

.pizzeria-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.pizzeria-card-content {
  padding: 1.5rem;
}

.pizzeria-name {
  font-size: 1.25rem;
  margin-bottom: 0.25rem;
  color: #333;
}

.pizzeria-city {
  color: #666;
  font-size: 0.875rem;
}

.map-view {
  background: #fff;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.map-container {
  height: 300px;
  width: 100%;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.map-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  color: #333;
}

.map-info p {
  margin: 0.25rem 0;
  color: #666;
}

.view-on-map-btn {
  background: #ff3e00;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
  width: 100%;
}

.view-on-map-btn:hover {
  background: #e63500;
}
</style>