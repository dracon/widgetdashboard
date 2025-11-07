<template>
  <div class="widget-content">
    <h3>{{ config.title }}</h3>
    <table class="data-table">
      <thead>
      <tr>
        <th v-for="col in config.columns" :key="col">{{ col }}</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(row, idx) in config.data" :key="idx">
        <td v-for="col in config.columns" :key="col">{{ row[col] }}</td>
      </tr>
      </tbody>
    </table>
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

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 10px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.data-table th {
  background: #f5f5f5;
  font-weight: 600;
  color: #333;
}
</style>
