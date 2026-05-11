import type {Meta, StoryObj} from "@storybook/react"
import TerminalWindow from "./TerminalWindow"

const meta: Meta<typeof TerminalWindow> = {
    title: "Components/TerminalWindow",
    component: TerminalWindow,
}
export default meta
type Story = StoryObj<typeof TerminalWindow>
export const Default: Story = {
    args: {
        title: "npm",
        children: (
            <>
            <p>$ npm install trace-ui</p>
            
            <p className="mt-2 text-cyan-400">
                ✔️ Packages installed successfully </p>
                </>
        ),
    },
}