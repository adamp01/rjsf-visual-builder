import type { FieldType, WidgetType, FormField } from './field';

export interface ComponentMetadata {
  type: FieldType;
  widget?: WidgetType;
  label: string;
  icon?: string;
  category: 'basic' | 'advanced' | 'layout' | 'custom';
  defaultProps: Partial<FormField>;
  supportsValidation?: string[];
  supportsConditional?: boolean;
}

export const DEFAULT_COMPONENTS: ComponentMetadata[] = [
  {
    type: 'string',
    widget: 'text',
    label: 'Text Input',
    icon: '✏️',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Text Field',
    },
    supportsValidation: ['minLength', 'maxLength', 'pattern'],
    supportsConditional: true,
  },
  {
    type: 'string',
    widget: 'textarea',
    label: 'Text Area',
    icon: '📄',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Text Area',
      uiOptions: {
        'ui:widget': 'textarea',
      },
    },
    supportsValidation: ['minLength', 'maxLength'],
    supportsConditional: true,
  },
  {
    type: 'string',
    widget: 'email',
    label: 'Email',
    icon: '📧',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Email',
      validation: {
        format: 'email',
      },
      uiOptions: {
        'ui:widget': 'email',
      },
    },
    supportsValidation: ['pattern'],
    supportsConditional: true,
  },
  {
    type: 'number',
    label: 'Number',
    icon: '🔢',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'number',
      title: 'Number Field',
    },
    supportsValidation: ['minimum', 'maximum', 'multipleOf'],
    supportsConditional: true,
  },
  {
    type: 'boolean',
    widget: 'checkbox',
    label: 'Checkbox',
    icon: '✅',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'boolean',
      title: 'Checkbox',
    },
    supportsConditional: true,
  },
  {
    type: 'string',
    widget: 'select',
    label: 'Dropdown',
    icon: '📋',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Select',
      validation: {
        enum: ['Option 1', 'Option 2', 'Option 3'],
      },
    },
    supportsConditional: true,
  },
  {
    type: 'string',
    widget: 'radio',
    label: 'Radio Group',
    icon: '🔘',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Radio Group',
      validation: {
        enum: ['Option 1', 'Option 2', 'Option 3'],
      },
      uiOptions: {
        'ui:widget': 'radio',
      },
    },
    supportsConditional: true,
  },
  {
    type: 'string',
    widget: 'date',
    label: 'Date Picker',
    icon: '📅',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Date',
      validation: {
        format: 'date',
      },
    },
    supportsConditional: true,
  },
  {
    type: 'array',
    label: 'Array Field',
    icon: '📑',
    category: 'advanced',
    defaultProps: {
      id: '',
      type: 'array',
      title: 'List',
    },
    supportsValidation: ['minItems', 'maxItems', 'uniqueItems'],
    supportsConditional: true,
  },
  {
    type: 'object',
    label: 'Object Field',
    icon: '📦',
    category: 'advanced',
    defaultProps: {
      id: '',
      type: 'object',
      title: 'Object',
    },
    supportsConditional: true,
  },
  {
    type: 'null',
    label: 'Text Section',
    icon: '💬',
    category: 'layout',
    defaultProps: {
      id: '',
      type: 'null',
      title: '',
      description: 'Add descriptive text here to guide users through your form.',
      uiOptions: {
        'ui:widget': 'hidden',
        'ui:title': ' ',
      },
    },
    supportsConditional: false,
  },
];
