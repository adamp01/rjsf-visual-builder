import React from 'react';
import { RJSFBuilder } from '@rjsf-builder/core';
import type { RJSFSchema, UiSchema } from '@rjsf-builder/core';

export function BasicExample() {
  const handleSchemaChange = (schema: RJSFSchema, uiSchema: UiSchema) => {
    console.log('Generated Schema:', schema);
    console.log('Generated UI Schema:', uiSchema);
  };

  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <RJSFBuilder onSchemaChange={handleSchemaChange} />
    </div>
  );
}
