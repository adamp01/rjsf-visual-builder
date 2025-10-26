import { useEffect } from 'react';
import type { RJSFBuilderProps } from '@rjsf-builder/types';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import { parseSchemaToFields } from '@rjsf-builder/utils/schema-generator';
import './RJSFBuilder.module.css';

export function RJSFBuilder({
  onSchemaChange,
  initialSchema,
  initialUiSchema,
  className = '',
}: RJSFBuilderProps) {
  const { schema, uiSchema, setFields } = useBuilderStore();

  useEffect(() => {
    if (initialSchema) {
      const fields = parseSchemaToFields(initialSchema, initialUiSchema);
      setFields(fields);
    }
  }, [initialSchema, initialUiSchema, setFields]);

  useEffect(() => {
    if (onSchemaChange) {
      onSchemaChange(schema, uiSchema);
    }
  }, [schema, uiSchema, onSchemaChange]);

  return (
    <div className={`rjsf-builder ${className}`}>
      <div className="rjsf-builder__layout">
        <div className="rjsf-builder__palette">
          {/* ComponentPalette will go here */}
          <h3>Component Palette</h3>
        </div>

        <div className="rjsf-builder__canvas">
          {/* FormCanvas will go here */}
          <h3>Form Canvas</h3>
        </div>

        <div className="rjsf-builder__config">
          {/* ConfigPanel will go here */}
          <h3>Configuration</h3>
        </div>
      </div>
    </div>
  );
}
