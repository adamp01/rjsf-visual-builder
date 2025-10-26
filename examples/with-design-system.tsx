import React from 'react';
import type { WidgetProps } from '@rjsf/utils';
import { RJSFBuilder } from '@rjsf-builder/core';
import type { DesignSystemConfig, RJSFSchema, UiSchema } from '@rjsf-builder/core';

// Example custom widget using a design system
function CustomTextWidget(props: WidgetProps) {
  return (
    <div className="custom-text-widget">
      <label>{props.label}</label>
      <input
        type="text"
        value={props.value || ''}
        onChange={(e) => props.onChange(e.target.value)}
        className="custom-input"
      />
    </div>
  );
}

// Example custom template
function CustomFieldTemplate(props: {
  label?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  errors?: React.ReactNode;
  help?: React.ReactNode;
}) {
  return (
    <div className="custom-field">
      {props.label}
      {props.description}
      {props.children}
      {props.errors}
      {props.help}
    </div>
  );
}

export function DesignSystemExample() {
  const designSystem: DesignSystemConfig = {
    widgets: {
      TextWidget: CustomTextWidget,
    },
    templates: {
      FieldTemplate: CustomFieldTemplate,
    },
  };

  const handleSchemaChange = (schema: RJSFSchema, uiSchema: UiSchema) => {
    console.log('Generated Schema:', schema);
    console.log('Generated UI Schema:', uiSchema);
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <RJSFBuilder designSystem={designSystem} onSchemaChange={handleSchemaChange} />
    </div>
  );
}
