<template>
  <section class="pizzerias-section">
    <div class="container">
      <h2 class="section-title">{{ $t('pizzerias') }}</h2>
      <p class="section-subtitle">{{ $t('search') }}</p>
      
      <div class="pizzerias-grid" v-if="pizzerias.length > 0">
        <PizzeriaCard
          v-for="pizzeria in pizzerias"
          :key="pizzeria.id"
          :pizzeria="pizzeria"
        />
      </div>
      
      <p class="no-results" v-else>
        {{ $t('noResults') }}
      </p>
    </div>
  </section>
</template>

<script>
export default {
  props: {
    pizzerias: {
      type: Array,
      required: true
    }
  }
}
</script>