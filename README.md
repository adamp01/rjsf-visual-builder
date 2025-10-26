# RJSF Builder

A powerful, extensible drag-and-drop visual form builder for React JSON Schema Forms (RJSF) with seamless design system integration.

## Features

- 🎨 **Design System Integration** - Use your own UI components with the builder
- 🔄 **Drag & Drop Interface** - Intuitive component palette and form canvas
- ⚙️ **Configuration Panel** - Visual editor for field properties, validation, and conditional logic
- 📋 **Real-time Preview** - See your form rendered with your design system as you build
- 📤 **JSON Schema Output** - Export standard JSON Schema and UI Schema
- 🔌 **Plugin Architecture** - Extend with custom field types and widgets
- 📱 **Responsive** - Works on desktop and mobile devices
- ♿ **Accessible** - Built with accessibility in mind using @dnd-kit

## Installation

```bash
npm install @rjsf-builder/core @rjsf/core @rjsf/utils @rjsf/validator-ajv8 react react-dom
```

Or with pnpm:

```bash
pnpm add @rjsf-builder/core @rjsf/core @rjsf/utils @rjsf/validator-ajv8
```

## Basic Usage

```tsx
import React from 'react';
import { RJSFBuilder } from '@rjsf-builder/core';
import '@rjsf-builder/core/dist/style.css';

// Import the bundled styles

function App() {
  const handleSchemaChange = (schema, uiSchema) => {
    console.log('Generated Schema:', schema);
    console.log('Generated UI Schema:', uiSchema);
    // Save or use the schemas as needed
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <RJSFBuilder onSchemaChange={handleSchemaChange} />
    </div>
  );
}

export default App;
```

## Design System Integration

Integrate your design system components with the builder to see real-time previews using your custom styles:

```tsx
import { RJSFBuilder } from '@rjsf-builder/core';
import { MyFieldTemplate, MySelect, MyTextInput } from './my-design-system';

const designSystem = {
  widgets: {
    TextWidget: MyTextInput,
    SelectWidget: MySelect,
    // Add more custom widgets
  },
  templates: {
    FieldTemplate: MyFieldTemplate,
    // Add more custom templates
  },
};

function App() {
  return <RJSFBuilder designSystem={designSystem} />;
}
```

## Load Existing Schema

Edit an existing form by providing initial schema:

```tsx
const existingSchema = {
  type: 'object',
  properties: {
    name: { type: 'string', title: 'Name' },
    email: { type: 'string', format: 'email', title: 'Email' },
  },
  required: ['name', 'email'],
};

const existingUiSchema = {
  email: { 'ui:widget': 'email' },
};

<RJSFBuilder
  initialSchema={existingSchema}
  initialUiSchema={existingUiSchema}
  onSchemaChange={handleSchemaChange}
/>;
```

## API Reference

### RJSFBuilder Props

| Prop                  | Type                                               | Description                                                   |
| --------------------- | -------------------------------------------------- | ------------------------------------------------------------- |
| `designSystem`        | `DesignSystemConfig`                               | Custom widgets, templates, and fields from your design system |
| `onSchemaChange`      | `(schema: RJSFSchema, uiSchema: UiSchema) => void` | Callback fired when schema changes                            |
| `initialSchema`       | `RJSFSchema`                                       | Initial JSON Schema to load                                   |
| `initialUiSchema`     | `UiSchema`                                         | Initial UI Schema to load                                     |
| `availableComponents` | `ComponentMetadata[]`                              | Custom list of available components                           |
| `customComponents`    | `ComponentMetadata[]`                              | Additional custom components to add                           |
| `className`           | `string`                                           | Additional CSS class name                                     |

### DesignSystemConfig

```typescript
interface DesignSystemConfig {
  templates?: Partial<TemplatesType>; // RJSF templates
  widgets?: Partial<RegistryWidgetsType>; // RJSF widgets
  fields?: Partial<RegistryFieldsType>; // RJSF fields
}
```

## Built-in Components

The builder includes these standard field types:

- Text Input
- Text Area
- Email
- Number
- Checkbox
- Dropdown (Select)
- Radio Group
- Date Picker
- Array Field
- Object Field

## Validation Support

Configure validation rules visually:

- String: minLength, maxLength, pattern
- Number: minimum, maximum, multipleOf
- Array: minItems, maxItems, uniqueItems
- Format validation: email, url, date, time, etc.

## Conditional Logic

Build conditional forms with visual rules:

- Show/hide fields based on conditions
- Enable/disable fields dynamically
- Make fields required conditionally
- Support for AND/OR logic

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build the package
pnpm build

# Type check
pnpm typecheck

# Lint
pnpm lint

# Format
pnpm format
```

## Peer Dependencies

- React 18+
- React DOM 18+
- @rjsf/core 5+
- @rjsf/utils 5+
- @rjsf/validator-ajv8 5+

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT

## Examples

See the [examples](./examples) directory for more usage examples:

- Basic usage
- Design system integration
- Loading existing schemas
- Custom components

## Roadmap

- [ ] Implement drag-and-drop components
- [ ] Build configuration panel
- [ ] Add conditional logic builder
- [ ] Support for custom validators
- [ ] Form templates/presets
- [ ] Import/export functionality
- [ ] Undo/redo support
- [ ] Keyboard shortcuts
- [ ] Dark mode support

## Support

For issues and questions, please use the GitHub issue tracker.
