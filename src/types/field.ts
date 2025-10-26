export type FieldType = 'string' | 'number' | 'integer' | 'boolean' | 'array' | 'object' | 'null';

export type WidgetType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'password'
  | 'url'
  | 'color'
  | 'date'
  | 'datetime'
  | 'time'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'checkboxes'
  | 'range'
  | 'updown'
  | 'file'
  | 'hidden';

export interface ValidationRules {
  minLength?: number;
  maxLength?: number;
  minimum?: number;
  maximum?: number;
  pattern?: string;
  format?: string;
  enum?: unknown[];
  const?: unknown;
  multipleOf?: number;
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;
}

export interface ConditionalLogic {
  conditions: Condition[];
  action: 'show' | 'hide' | 'enable' | 'disable' | 'require';
  operator?: 'and' | 'or';
}

export interface Condition {
  field: string;
  operator:
    | 'equals'
    | 'notEquals'
    | 'contains'
    | 'greaterThan'
    | 'lessThan'
    | 'isEmpty'
    | 'isNotEmpty';
  value?: unknown;
}

export interface FormField {
  id: string;
  type: FieldType;
  widget?: WidgetType;
  title: string;
  description?: string;
  required?: boolean;
  properties?: Record<string, unknown>;
  validation?: ValidationRules;
  conditionalLogic?: ConditionalLogic;
  uiOptions?: Record<string, unknown>;
}
