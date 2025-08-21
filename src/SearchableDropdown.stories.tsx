import type { Meta, StoryObj } from "@storybook/react";
import { SearchableDropdown } from "./SearchableDropdown";

const meta = {
  title: "Components/SearchableDropdown",
  component: SearchableDropdown,
  parameters: { layout: "centered" },
  args: {
    options: Array.from({ length: 5 }).map((_, i) => ({ value: i + 1, label: `Option ${i + 1}` })),
    searchable: true,
    multiple: false
  },
  argTypes: {
    onChange: { action: "changed" }
  }
} satisfies Meta<typeof SearchableDropdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  render: (args: any) => {
    return <SearchableDropdown {...args} />;
  }
} as any;

export const Multiple: Story = {
  args: { multiple: true },
  render: (args: any) => {
    return <SearchableDropdown {...args} />;
  }
} as any;

export const NoSearch: Story = {
  args: { searchable: false }
} as any;
