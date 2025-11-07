<template>
  <div class="widget-content">
    <h3>{{ config.title }}</h3>
    <div class="simple-chart">
      <div
          v-for="(item, idx) in config.data"
          :key="idx"
          class="chart-bar"
          :style="{ height: (item.value / maxValue * 100) + '%' }"
      >
        <span class="bar-label">{{ item.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  config: {
    type: Object,
    required: true
  }
})

const maxValue = computed(() =>
    Math.max(...props.config.data.map(d => d.value))
)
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

.simple-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: calc(100% - 50px);
  padding: 20px 0;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(to top, #4CAF50, #81C784);
  margin: 0 5px;
  border-radius: 4px 4px 0 0;
  min-height: 20px;
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar-label {
  position: absolute;
  bottom: -25px;
  font-size: 12px;
  color: #666;
}
</style>
