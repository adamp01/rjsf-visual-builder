# RJSF Builder Examples

This directory contains example implementations of the RJSF Builder.

## Examples

### 1. Basic Usage (`basic-usage.tsx`)
The simplest implementation with no custom configuration.

### 2. With Design System (`with-design-system.tsx`)
Shows how to integrate custom widgets and templates from your design system.

### 3. With Initial Schema (`with-initial-schema.tsx`)
Demonstrates loading an existing JSON Schema to edit in the builder.

## Running Examples

These examples are meant to be copied into your React application. To use them:

1. Install the package:
```bash
npm install @rjsf-builder/core
# or
pnpm add @rjsf-builder/core
```

2. Import the styles:
```tsx
import '@rjsf-builder/core/styles.css';
```

3. Use the component:
```tsx
import { RJSFBuilder } from '@rjsf-builder/core';
import { BasicExample } from './examples/basic-usage';
```

## Design System Integration

To integrate with your design system, pass your custom components:

```tsx
const designSystem = {
  widgets: {
    TextWidget: YourCustomTextInput,
    SelectWidget: YourCustomSelect,
  },
  templates: {
    FieldTemplate: YourCustomFieldTemplate,
    ObjectFieldTemplate: YourCustomObjectTemplate,
  },
};

<RJSFBuilder designSystem={designSystem} />
```
