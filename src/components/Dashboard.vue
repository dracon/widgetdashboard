<template>
  <div class="dashboard-container">
    <div class="toolbar">
      <h2>Dashboard</h2>
      <button @click="showWidgetSelector = true" class="btn-primary">
        Add Widget
      </button>
    </div>

    <div ref="gridContainer" class="grid-stack"></div>

    <WidgetSelector
        v-if="showWidgetSelector"
        :available-widgets="availableWidgets"
        @close="showWidgetSelector = false"
        @select="addWidget"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGridStack } from '@/composables/useGridStack'
import { useWidgets } from '@/composables/useWidgets'
import WidgetSelector from './WidgetSelector.vue'
import 'gridstack/dist/gridstack.min.css'

const gridContainer = ref(null)
const showWidgetSelector = ref(false)

const { availableWidgets, createWidgetElement } = useWidgets()
const { grid, containers, initGridStack } = useGridStack()

const addWidget = (widget) => {
  const container = {
    id: Date.now(),
    x: 0,
    y: 0,
    w: widget.defaultSize.w,
    h: widget.defaultSize.h,
    component: widget.component,
    config: { ...widget.defaultConfig }
  }

  containers.value.push(container)

  const widgetEl = createWidgetElement(container)

  grid.value.addWidget(widgetEl, {
    x: container.x,
    y: container.y,
    w: container.w,
    h: container.h
  })

  showWidgetSelector.value = false
}

onMounted(() => {
  initGridStack(gridContainer.value, containers)
})
</script>

<!--<style scoped>-->
<!--.dashboard-container {-->
<!--  padding: 20px;-->
<!--  min-height: 100vh;-->
<!--  background: #f5f5f5;-->
<!--}-->

<!--.toolbar {-->
<!--  display: flex;-->
<!--  justify-content: space-between;-->
<!--  align-items: center;-->
<!--  margin-bottom: 20px;-->
<!--  padding: 15px;-->
<!--  background: white;-->
<!--  border-radius: 8px;-->
<!--  box-shadow: 0 2px 4px rgba(0,0,0,0.1);-->
<!--}-->

<!--.toolbar h2 {-->
<!--  margin: 0;-->
<!--  color: #333;-->
<!--}-->

<!--.btn-primary {-->
<!--  padding: 10px 20px;-->
<!--  background: #4CAF50;-->
<!--  color: white;-->
<!--  border: none;-->
<!--  border-radius: 4px;-->
<!--  cursor: pointer;-->
<!--  font-size: 14px;-->
<!--  font-weight: 500;-->
<!--  transition: background 0.2s;-->
<!--}-->

<!--.btn-primary:hover {-->
<!--  background: #45a049;-->
<!--}-->

<!--:deep(.grid-stack-item-content) {-->
<!--  background: white;-->
<!--  border-radius: 8px;-->
<!--  box-shadow: 0 2px 8px rgba(0,0,0,0.1);-->
<!--  overflow: hidden;-->
<!--}-->
<!--</style>-->
