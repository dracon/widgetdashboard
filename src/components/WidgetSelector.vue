<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      <h3>Select a Widget</h3>
      <div class="widget-list">
        <div
            v-for="widget in availableWidgets"
            :key="widget.type"
            class="widget-option"
            @click="$emit('select', widget)"
        >
          <div class="widget-icon">{{ widget.icon }}</div>
          <div class="widget-info">
            <h4>{{ widget.name }}</h4>
            <p>{{ widget.description }}</p>
          </div>
        </div>
      </div>
      <button @click="$emit('close')" class="btn-secondary">
        Cancel
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  availableWidgets: {
    type: Array,
    required: true
  }
})

defineEmits(['close', 'select'])
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--bg-widget);
  padding: 30px;
  border-radius: 8px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin-top: 0;
}

.widget-list {
  display: grid;
  gap: 15px;
  margin: 20px 0;
}

.widget-option {
  display: flex;
  align-items: center;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.widget-option:hover {
  border-color: #4CAF50;
  background: var(--hover-bg);
}

.widget-icon {
  font-size: 36px;
  margin-right: 15px;
}

.widget-info h4 {
  margin: 0 0 5px 0;
}

.widget-info p {
  margin: 0;
  font-size: 14px;
}

.btn-secondary {
  padding: 10px 20px;
  background: #757575;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 20px;
}

.btn-secondary:hover {
  background: #616161;
}
</style>