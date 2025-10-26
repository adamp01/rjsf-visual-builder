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
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Select',
      validation: {
        enum: [],
      },
    },
    supportsConditional: true,
  },
  {
    type: 'string',
    widget: 'radio',
    label: 'Radio Group',
    category: 'basic',
    defaultProps: {
      id: '',
      type: 'string',
      title: 'Radio Group',
      validation: {
        enum: [],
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
    category: 'advanced',
    defaultProps: {
      id: '',
      type: 'object',
      title: 'Object',
    },
    supportsConditional: true,
  },
];
