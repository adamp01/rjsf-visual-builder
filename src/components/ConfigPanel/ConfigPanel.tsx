import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { FormField } from '@rjsf-builder/types';
import { BasicProperties } from './sections/BasicProperties';
import { DisplayOptions } from './sections/DisplayOptions';
import { StringValidation } from './sections/validation/StringValidation';
import { NumberValidation } from './sections/validation/NumberValidation';
import { ArrayValidation } from './sections/validation/ArrayValidation';
import { EnumEditor } from './sections/EnumEditor';
import './ConfigPanel.css';

export function ConfigPanel() {
  const { selectedFieldId, updateField, selectField, fields } = useBuilderStore();
  const selectedField = fields.find((f) => f.id === selectedFieldId);

  if (!selectedField) {
    return <EmptyState />;
  }

  const handleFieldUpdate = (updates: Partial<FormField>) => {
    updateField(selectedField.id, updates);
  };

  const handleValidationUpdate = (key: string, value: unknown) => {
    const newValidation = { ...selectedField.validation, [key]: value };
    handleFieldUpdate({ validation: newValidation });
  };

  const isStringField = selectedField.type === 'string';
  const isNumberField = selectedField.type === 'number' || selectedField.type === 'integer';
  const isArrayField = selectedField.type === 'array';
  const hasEnumOptions = selectedField.widget === 'select' || selectedField.widget === 'radio';

  return (
    <div className="config-panel">
      <PanelHeader onClose={() => selectField(null)} />

      <div className="config-panel__content">
        <BasicProperties field={selectedField} onUpdate={handleFieldUpdate} />

        <DisplayOptions field={selectedField} onUpdate={handleFieldUpdate} />

        {isStringField && (
          <StringValidation field={selectedField} onValidationUpdate={handleValidationUpdate} />
        )}

        {isNumberField && (
          <NumberValidation field={selectedField} onValidationUpdate={handleValidationUpdate} />
        )}

        {isArrayField && (
          <ArrayValidation field={selectedField} onValidationUpdate={handleValidationUpdate} />
        )}

        {hasEnumOptions && <EnumEditor field={selectedField} onUpdate={handleFieldUpdate} />}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="config-panel">
      <h3 className="config-panel__title">Configuration</h3>
      <div className="config-panel__empty">
        <div className="config-panel__empty-icon">⚙️</div>
        <p className="config-panel__empty-text">
          Select a field from the canvas to configure its properties
        </p>
      </div>
    </div>
  );
}

function PanelHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="config-panel__header">
      <h3 className="config-panel__title">Configuration</h3>
      <button className="config-panel__close" onClick={onClose} title="Close panel">
        ×
      </button>
    </div>
  );
}
