<template>
  <section class="pizzerias-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ $t('pizzerias') }}</h2>
        <p class="section-subtitle">{{ $t('search') }}</p>
      </div>
      
      <div class="pizzerias-grid">
        <PizzeriaCard
          v-for="pizzeria in pizzerias"
          :key="pizzeria.id"
          :pizzeria="pizzeria"
          @open-details="handleOpenDetails"
        />
      </div>
    </div>
  </section>
</template>

<script>
import PizzeriaCard from './PizzeriaCard.vue'

export default {
  components: {
    PizzeriaCard
  },
  props: {
    pizzerias: {
      type: Array,
      required: false
    }
  },
  data() {
    return {
      localPizzerias: []
    }
  },
  mounted() {
    if (this.pizzerias && this.pizzerias.length > 0) {
      this.localPizzerias = this.pizzerias
    }
  },
  methods: {
    handleOpenDetails(pizzeriaId) {
      const pizzeria = this.pizzerias.find(p => p.id === pizzeriaId)
      if (pizzeria) {
        this.$emit('open-details', pizzeria)
      }
    }
  }
}
</script>