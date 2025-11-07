import { ref, h, createApp } from 'vue'
import TableWidget from '@/components/widgets/TableWidget.vue'
import ChartWidget from '@/components/widgets/ChartWidget.vue'
import StatsWidget from '@/components/widgets/StatsWidget.vue'

const widgetComponents = {
    TableWidget,
    ChartWidget,
    StatsWidget
}

export function useWidgets() {
    const availableWidgets = ref([
        {
            type: 'table',
            name: 'Data Table',
            icon: '📊',
            description: 'Display tabular data',
            component: 'TableWidget',
            defaultConfig: {
                title: 'Sales Data',
                columns: ['Product', 'Sales', 'Revenue'],
                data: [
                    { Product: 'Item A', Sales: '120', Revenue: '$12,000' },
                    { Product: 'Item B', Sales: '85', Revenue: '$8,500' },
                    { Product: 'Item C', Sales: '200', Revenue: '$20,000' }
                ]
            },
            defaultSize: { w: 6, h: 4 }
        },
        {
            type: 'chart',
            name: 'Bar Chart',
            icon: '📈',
            description: 'Visualize data with charts',
            component: 'ChartWidget',
            defaultConfig: {
                title: 'Monthly Revenue',
                data: [
                    { label: 'Jan', value: 4500 },
                    { label: 'Feb', value: 5200 },
                    { label: 'Mar', value: 4800 },
                    { label: 'Apr', value: 6100 },
                    { label: 'May', value: 5900 }
                ]
            },
            defaultSize: { w: 6, h: 4 }
        },
        {
            type: 'stats',
            name: 'Statistics Card',
            icon: '💹',
            description: 'Show key metrics',
            component: 'StatsWidget',
            defaultConfig: {
                title: 'Total Revenue',
                value: '$48,592',
                label: 'This month',
                change: 12.5
            },
            defaultSize: { w: 3, h: 2 }
        }
    ])

    const createWidgetElement = (container) => {
        const div = document.createElement('div')
        div.classList.add('grid-stack-item')
        div.dataset.containerId = container.id

        const content = document.createElement('div')
        content.classList.add('grid-stack-item-content')

        const ComponentClass = widgetComponents[container.component]
        const app = createApp({
            render: () => h(ComponentClass, {
                config: container.config
            })
        })

        app.mount(content)

        div.appendChild(content)
        return div
    }

    return {
        availableWidgets,
        createWidgetElement
    }
}