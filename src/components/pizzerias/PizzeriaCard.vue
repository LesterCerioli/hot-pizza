<template>
  <article class="pizzeria-card" :class="stateClass" @click="openDetails">
    <div class="card-image">
      <img :src="pizzeria.imageUrl" :alt="pizzeria.name" class="pizzeria-image" loading="lazy" />
    </div>
    <div class="card-content">
      <span class="card-badge">{{ pizzeria.city }}, {{ pizzeria.state }}</span>
      <h3 class="card-name">{{ pizzeria.name }}</h3>
      <p class="card-address">
        <span class="card-ico">📍</span>{{ pizzeria.address }}
      </p>
      <p class="card-phone">
        <span class="card-ico">📞</span>{{ pizzeria.phone }}
      </p>
    </div>
  </article>
</template>

<script>
export default {
  props: {
    pizzeria: {
      type: Object,
      required: true
    }
  },
  computed: {
    stateClass() {
      return 'state-' + (this.pizzeria.state || '').toLowerCase()
    }
  },
  methods: {
    openDetails() {
      this.$emit('open-details', this.pizzeria.id)
    }
  }
}
</script>

<style scoped>
.pizzeria-card {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  min-height: 150px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.12);
  border-left: 8px solid #ff6e40;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.pizzeria-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.2);
}

.state-rj {
  border-left-color: #00a86b;
  background: linear-gradient(120deg, #eafff5 0%, #ffffff 60%);
}
.state-sp {
  border-left-color: #ff8c00;
  background: linear-gradient(120deg, #fff3e0 0%, #ffffff 60%);
}
.state-ny {
  border-left-color: #e63946;
  background: linear-gradient(120deg, #ffe9eb 0%, #ffffff 60%);
}

.card-image {
  flex: 0 0 42%;
  max-width: 42%;
  overflow: hidden;
  background: #ffe;
}

.pizzeria-image {
  width: 100%;
  height: 100%;
  min-height: 150px;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.pizzeria-card:hover .pizzeria-image {
  transform: scale(1.08);
}

.card-content {
  flex: 1;
  padding: 0.85rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.25rem;
  min-width: 0;
}

.card-badge {
  align-self: flex-start;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #fff;
  background: #ff6e40;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  margin-bottom: 0.2rem;
}
.state-rj .card-badge { background: #00a86b; }
.state-sp .card-badge { background: #ff8c00; }
.state-ny .card-badge { background: #e63946; }

.card-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-address,
.card-phone {
  font-size: 0.8rem;
  color: #5b6b73;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-ico {
  margin-right: 0.3rem;
}
</style>
