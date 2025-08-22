# SearchableDropdown

A lightweight, accessible React dropdown component with search functionality, multi-select support, and customizable styling. Built with TypeScript and Tailwind CSS.

## Features

- 🔍 **Searchable**: Filter options by typing
- 🎯 **Multi-select**: Support for single or multiple selections
- 🎨 **Customizable**: Multiple visual styles (default and outlined)
- ♿ **Accessible**: Keyboard navigation and screen reader support
- 📱 **Responsive**: Works on all screen sizes
- 🎭 **Highlighted search**: Visual feedback for search matches
- ⌨️ **Keyboard shortcuts**: ESC to close, click outside to close

## Installation

```bash
npm install searchable-dropdown
# or
yarn add searchable-dropdown
```

## Basic Usage

```tsx
import { SearchableDropdown } from 'searchable-dropdown';

const options = [
  { value: 1, label: 'Option 1' },
  { value: 2, label: 'Option 2' },
  { value: 3, label: 'Option 3' },
];

function App() {
  const handleChange = (selected) => {
    console.log('Selected:', selected);
  };

  return (
    <SearchableDropdown
      options={options}
      onChange={handleChange}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `Option[]` | **Required** | Array of options to display |
| `multiple` | `boolean` | `false` | Enable multi-select mode |
| `searchable` | `boolean` | `true` | Enable search functionality |
| `onChange` | `(value: Option \| Option[] \| null) => void` | - | Callback when selection changes |

### Option Interface

```tsx
interface Option {
  value: string | number;
  label: string;
  icon?: React.ReactNode; // Optional icon for each option
}
```

## Examples

### Single Selection

```tsx
<SearchableDropdown
  options={options}
  onChange={(selected) => console.log(selected)}
/>
```

### Multiple Selection

```tsx
<SearchableDropdown
  options={options}
  multiple={true}
  onChange={(selected) => console.log(selected)} // Returns array of options
/>
```

### Without Search

```tsx
<SearchableDropdown
  options={options}
  searchable={false}
  onChange={handleChange}
/>
```

### With Icons

```tsx
const optionsWithIcons = [
  { 
    value: 'react', 
    label: 'React', 
    icon: <ReactIcon className="w-4 h-4" />
  },
  { 
    value: 'vue', 
    label: 'Vue', 
    icon: <VueIcon className="w-4 h-4" />
  },
];

<SearchableDropdown
  options={optionsWithIcons}
  onChange={handleChange}
/>
```

## Styling

The component uses Tailwind CSS classes and is fully customizable. The main classes you can override:

- **Trigger button**: `min-w-[320px] w-full h-10 px-3 py-1 bg-white border border-gray-300 rounded-sm`
- **Dropdown container**: `bg-white border border-gray-300 rounded-sm shadow-lg`
- **Selected options (multi)**: `inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-gray-100 border border-gray-300 text-xs`
- **Search input**: `w-full pl-8 pr-8 py-2 outline-none rounded-t-lg`
- **Option items**: `px-3 py-2 cursor-pointer flex items-center gap-2`

## Keyboard Navigation

- **Tab**: Navigate to the dropdown
- **Enter/Space**: Open/close dropdown
- **Arrow keys**: Navigate through options
- **Escape**: Close dropdown
- **Type**: Search through options (when searchable is true)

## Accessibility

- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader compatible
- Focus management
- Click outside to close

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

```bash
# Install dependencies
npm install

# Start Storybook
npm run storybook

# Build the component
npm run build

# Run tests
npm test

# Type checking
npm run typecheck
```

## License

MIT
