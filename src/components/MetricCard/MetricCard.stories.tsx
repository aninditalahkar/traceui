import type {Meta, StoryObj} from "@storybook/react"
import MetricCard from "./MetricCard"

const meta: Meta<typeof MetricCard> = {
    title: "Components/MetricCard",
    component: MetricCard,
}
export default meta
type Story = StoryObj<typeof MetricCard>
export const cpuUsage: Story = {
    args: {
        label: "CPU Usage",
        value: 42,
        suffix: "%",
        change: "+8%",
    },
}
export const Memory: Story = {
    args: {
        label: "Memory",
        value: 7,
        suffix: "GB",
        change: "-2%"
    },
}