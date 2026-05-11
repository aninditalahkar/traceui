import type {Meta, StoryObj} from "@storybook/react"
import PerformanceChart from "./PerformanceChart"

const meta: Meta<typeof PerformanceChart> = {
    title: "Components/PerformanceChart",
    component: PerformanceChart,
}
export default meta
type Story = StoryObj<typeof PerformanceChart>
export const Default: Story = {}