import type { RJSFSchema, UiSchema } from '@rjsf/utils';
import type { FormField } from '@rjsf-builder/types/field';

export function generateJSONSchema(fields: FormField[]): RJSFSchema {
  const schema: RJSFSchema = {
    type: 'object',
    properties: {},
    required: [],
  };

  fields.forEach((field) => {
    if (!schema.properties) schema.properties = {};

    const fieldSchema: RJSFSchema = {
      type: field.type,
      title: field.title,
    };

    if (field.description) {
      fieldSchema.description = field.description;
    }

    if (field.validation) {
      Object.assign(fieldSchema, field.validation);
    }

    if (field.type === 'array' && field.properties?.items) {
      fieldSchema.items = field.properties.items as RJSFSchema;
    }

    if (field.type === 'object' && field.properties?.properties) {
      fieldSchema.properties = field.properties.properties as Record<string, RJSFSchema>;
    }

    schema.properties[field.id] = fieldSchema;

    if (field.required && schema.required) {
      schema.required.push(field.id);
    }
  });

  if (schema.required?.length === 0) {
    delete schema.required;
  }

  return schema;
}

export function generateUISchema(fields: FormField[]): UiSchema {
  const uiSchema: UiSchema = {};

  fields.forEach((field) => {
    if (field.uiOptions && Object.keys(field.uiOptions).length > 0) {
      uiSchema[field.id] = field.uiOptions;
    }

    if (field.conditionalLogic) {
      if (!uiSchema[field.id]) {
        uiSchema[field.id] = {};
      }
      uiSchema[field.id]['ui:conditional'] = field.conditionalLogic;
    }
  });

  return uiSchema;
}

export function parseSchemaToFields(schema: RJSFSchema, uiSchema: UiSchema = {}): FormField[] {
  const fields: FormField[] = [];

  if (!schema.properties) return fields;

  Object.entries(schema.properties).forEach(([key, propSchema]) => {
    if (typeof propSchema === 'boolean') return;

    const typedSchema = propSchema as RJSFSchema;

    const field: FormField = {
      id: key,
      type: (typedSchema.type as FormField['type']) || 'string',
      title: (typedSchema.title as string) || key,
      description: typedSchema.description as string | undefined,
      required: schema.required?.includes(key),
      properties: {},
      uiOptions: uiSchema[key] || {},
    };

    const validation: FormField['validation'] = {};

    if (typedSchema.minLength !== undefined) validation.minLength = typedSchema.minLength as number;
    if (typedSchema.maxLength !== undefined) validation.maxLength = typedSchema.maxLength as number;
    if (typedSchema.minimum !== undefined) validation.minimum = typedSchema.minimum as number;
    if (typedSchema.maximum !== undefined) validation.maximum = typedSchema.maximum as number;
    if (typedSchema.pattern) validation.pattern = typedSchema.pattern as string;
    if (typedSchema.format) validation.format = typedSchema.format as string;
    if (typedSchema.enum) validation.enum = typedSchema.enum as unknown[];
    if (typedSchema.const !== undefined) validation.const = typedSchema.const;
    if (typedSchema.multipleOf !== undefined)
      validation.multipleOf = typedSchema.multipleOf as number;
    if (typedSchema.minItems !== undefined) validation.minItems = typedSchema.minItems as number;
    if (typedSchema.maxItems !== undefined) validation.maxItems = typedSchema.maxItems as number;
    if (typedSchema.uniqueItems !== undefined)
      validation.uniqueItems = typedSchema.uniqueItems as boolean;

    if (Object.keys(validation).length > 0) {
      field.validation = validation;
    }

    if (typedSchema.type === 'array' && typedSchema.items) {
      field.properties!.items = typedSchema.items;
    }

    if (typedSchema.type === 'object' && typedSchema.properties) {
      field.properties!.properties = typedSchema.properties;
    }

    fields.push(field);
  });

  return fields;
}
