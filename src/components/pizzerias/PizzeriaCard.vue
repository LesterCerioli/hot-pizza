<template>
  <article class="pizzeria-card" @click="openPizzeriaDetails">
    <img 
      :src="pizzeria.imageUrl" 
      :alt="pizzeria.name" 
      class="pizzeria-image"
    />
    <div class="pizzeria-card-content">
      <h3 class="pizzeria-name">{{ pizzeria.name }}</h3>
      <p class="pizzeria-city">{{ pizzeria.city }}, {{ pizzeria.state }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
interface PizzeriaProps {
  pizzeria: {
    id: string
    name: string
    address: string
    phone: string
    latitude: number
    longitude: number
    imageUrl: string
    description: string
    city: string
    state: string
  }
}

const props = defineProps<PizzeriaProps>()
const emit = defineEmits(['open-details'])

function openPizzeriaDetails() {
  emit('open-details', props.pizzeria.id)
}