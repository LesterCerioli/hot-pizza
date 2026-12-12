<template>
  <div class="map-view" v-if="pizzeria">
    <div class="map-address">
      <p>{{ pizzeria.address }}</p>
      <p>
        <a :href="mapUrl" target="_blank" class="view-on-map-btn">
          {{ $t('viewOnMap') }}
        </a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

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
const pizzeria = props.pizzeria

const mapUrl = computed(() =>
  `https://www.google.com/maps/search/?api=1&query=${pizzeria.latitude},${pizzeria.longitude}`
)