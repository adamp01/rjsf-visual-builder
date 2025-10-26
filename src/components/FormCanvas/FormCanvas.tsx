import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import type { RegistryWidgetsType, RegistryFieldsType } from '@rjsf/utils';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { DesignSystemConfig } from '@rjsf-builder/types';
import { SortableField } from './SortableField';
import './FormCanvas.css';

interface FormCanvasProps {
  designSystem?: DesignSystemConfig;
}

export function FormCanvas({ designSystem }: FormCanvasProps) {
  const { fields, schema, uiSchema, selectField, selectedFieldId } = useBuilderStore();
  const [mode, setMode] = useState<'builder' | 'preview'>('builder');

  const { setNodeRef, isOver } = useDroppable({
    id: 'form-canvas',
  });

  const fieldIds = fields.map((f) => f.id);

  return (
    <div className="form-canvas">
      <div className="form-canvas__header">
        <h3 className="form-canvas__title">Form Canvas</h3>
        <div className="form-canvas__mode-toggle">
          <button
            className={`form-canvas__mode-button ${mode === 'builder' ? 'form-canvas__mode-button--active' : ''}`}
            onClick={() => setMode('builder')}
          >
            Builder
          </button>
          <button
            className={`form-canvas__mode-button ${mode === 'preview' ? 'form-canvas__mode-button--active' : ''}`}
            onClick={() => setMode('preview')}
          >
            Preview
          </button>
        </div>
      </div>

      {mode === 'builder' ? (
        <div
          ref={setNodeRef}
          className={`form-canvas__drop-zone ${isOver ? 'form-canvas__drop-zone--over' : ''} ${fields.length === 0 ? 'form-canvas__drop-zone--empty' : ''}`}
        >
          {fields.length === 0 ? (
            <div className="form-canvas__empty-state">
              <div className="form-canvas__empty-icon">📋</div>
              <p className="form-canvas__empty-text">
                Drag components from the left panel to start building your form
              </p>
            </div>
          ) : (
            <div className="form-canvas__fields">
              <SortableContext items={fieldIds} strategy={verticalListSortingStrategy}>
                {fields.map((field) => (
                  <SortableField
                    key={field.id}
                    field={field}
                    isSelected={selectedFieldId === field.id}
                    onSelect={() => selectField(field.id)}
                  />
                ))}
              </SortableContext>
            </div>
          )}
        </div>
      ) : (
        <div className="form-canvas__preview-mode">
          {fields.length === 0 ? (
            <div className="form-canvas__empty-state">
              <div className="form-canvas__empty-icon">👁️</div>
              <p className="form-canvas__empty-text">
                Add some fields in Builder mode to see the preview
              </p>
            </div>
          ) : (
            <div className="form-canvas__preview-wrapper">
              <Form
                schema={schema}
                uiSchema={uiSchema}
                validator={validator}
                templates={designSystem?.templates || {}}
                widgets={(designSystem?.widgets || {}) as RegistryWidgetsType}
                fields={(designSystem?.fields || {}) as RegistryFieldsType}
                onSubmit={() => {}}
                onChange={() => {}}
              >
                <div />
              </Form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
