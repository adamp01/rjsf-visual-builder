import { useEffect } from 'react';
import { ComponentPalette } from '@rjsf-builder/components/ComponentPalette/ComponentPalette';
import { ConfigPanel } from '@rjsf-builder/components/ConfigPanel/ConfigPanel';
import { SchemaOutput } from '@rjsf-builder/components/ConfigPanel/SchemaOutput';
import { FormCanvas } from '@rjsf-builder/components/FormCanvas/FormCanvas';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { RJSFBuilderProps } from '@rjsf-builder/types';
import { parseSchemaToFields } from '@rjsf-builder/utils/schema-generator';
import { DndContext } from './DndContext';
import './RJSFBuilder.css';

export function RJSFBuilder({
  designSystem,
  onSchemaChange,
  initialSchema,
  initialUiSchema,
  availableComponents,
  customComponents,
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
    <DndContext>
      <div className={`rjsf-builder ${className}`}>
        <div className="rjsf-builder__layout">
          <div className="rjsf-builder__palette">
            <ComponentPalette
              availableComponents={availableComponents}
              customComponents={customComponents}
            />
          </div>

          <div className="rjsf-builder__canvas">
            <FormCanvas designSystem={designSystem} />
          </div>

          <div className="rjsf-builder__config">
            <ConfigPanel />
          </div>

          <div className="rjsf-builder__schema-output">
            <SchemaOutput />
          </div>
        </div>
      </div>
    </DndContext>
  );
}
