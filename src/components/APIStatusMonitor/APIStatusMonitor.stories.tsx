import type {Meta, StoryObj} from "@storybook/react"
import APIStatusMonitor from "./APIStatusMonitor"
const meta: Meta <typeof APIStatusMonitor> = {
    title: "Components/APIStatusMonitor",
    component: APIStatusMonitor,
}
export default meta
type Story = StoryObj<typeof APIStatusMonitor>
export const Online: Story = {
    args: {
        initialStatus: "Online",
    },
}
export const SlowResponse: Story = {
    args: {
        initialStatus: "Slow Response",
    },
}
export const Failed: Story = {
    args: {
        initialStatus: "API Failed",
    },
}
export const Reconnecting: Story = {
    args: {
        initialStatus: "Reconnecting...",
    },
}