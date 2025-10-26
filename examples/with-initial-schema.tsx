import React from 'react';
import { RJSFBuilder } from '@rjsf-builder/core';
import type { RJSFSchema, UiSchema } from '@rjsf-builder/core';

export function InitialSchemaExample() {
  const initialSchema: RJSFSchema = {
    type: 'object',
    properties: {
      firstName: {
        type: 'string',
        title: 'First Name',
        minLength: 2,
      },
      lastName: {
        type: 'string',
        title: 'Last Name',
      },
      age: {
        type: 'number',
        title: 'Age',
        minimum: 0,
        maximum: 120,
      },
      email: {
        type: 'string',
        title: 'Email',
        format: 'email',
      },
    },
    required: ['firstName', 'lastName', 'email'],
  };

  const initialUiSchema: UiSchema = {
    email: {
      'ui:widget': 'email',
    },
  };

  const handleSchemaChange = (schema: RJSFSchema, uiSchema: UiSchema) => {
    console.log('Updated Schema:', schema);
    console.log('Updated UI Schema:', uiSchema);
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <RJSFBuilder
        initialSchema={initialSchema}
        initialUiSchema={initialUiSchema}
        onSchemaChange={handleSchemaChange}
      />
    </div>
  );
}
