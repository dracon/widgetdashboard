import { ref } from 'vue'
import { GridStack } from 'gridstack'

export function useGridStack() {
    const grid = ref(null)
    const containers = ref([])

    const initGridStack = (element, containersRef) => {
        grid.value = GridStack.init({
            cellHeight: 80,
            acceptWidgets: true,
            removable: true,
            float: true
        }, element)

        // Listen to grid changes
        grid.value.on('change', (event, items) => {
            items.forEach(item => {
                const container = containersRef.value.find(
                    c => c.id === parseInt(item.el.dataset.containerId)
                )
                if (container) {
                    container.x = item.x
                    container.y = item.y
                    container.w = item.w
                    container.h = item.h
                }
            })
        })

        grid.value.on('removed', (event, items) => {
            items.forEach(item => {
                const id = parseInt(item.el.dataset.containerId)
                containersRef.value = containersRef.value.filter(c => c.id !== id)
            })
        })
    }

    return {
        grid,
        containers,
        initGridStack
    }
}