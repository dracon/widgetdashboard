<template>
  <div class="widget-content stats-widget">
    <h3>{{ config.title }}</h3>
    <div class="stat-value">{{ config.value }}</div>
    <div class="stat-label">{{ config.label }}</div>
    <div class="stat-change" :class="config.change >= 0 ? 'positive' : 'negative'">
      {{ config.change >= 0 ? '↑' : '↓' }} {{ Math.abs(config.change) }}%
    </div>
  </div>
</template>

<script setup>
defineProps({
  config: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.widget-content {
  padding: 20px;
  height: 100%;
  overflow: auto;
}

.widget-content h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 18px;
}

.stats-widget {
  text-align: center;
}

.stat-value {
  font-size: 36px;
  font-weight: bold;
  color: #4CAF50;
  margin: 20px 0 10px;
}

.stat-label {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.stat-change {
  font-size: 16px;
  font-weight: 600;
}

.stat-change.positive {
  color: #4CAF50;
}

.stat-change.negative {
  color: #f44336;
}
</style>
