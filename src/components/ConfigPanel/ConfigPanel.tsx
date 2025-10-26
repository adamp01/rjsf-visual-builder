import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import './ConfigPanel.css';
import { BasicProperties } from './sections/BasicProperties';
import { DisplayOptions } from './sections/DisplayOptions';
import { EnumEditor } from './sections/EnumEditor';
import { ArrayValidation } from './sections/validation/ArrayValidation';
import { NumberValidation } from './sections/validation/NumberValidation';
import { StringValidation } from './sections/validation/StringValidation';

export function ConfigPanel() {
  const { selectedFieldId, selectField, fields } = useBuilderStore();
  const selectedField = fields.find((f) => f.id === selectedFieldId);

  if (!selectedField) {
    return <EmptyState />;
  }

  const isStringField = selectedField.type === 'string';
  const isNumberField = selectedField.type === 'number' || selectedField.type === 'integer';
  const isArrayField = selectedField.type === 'array';
  const hasEnumOptions = selectedField.widget === 'select' || selectedField.widget === 'radio';

  return (
    <div className="config-panel">
      <PanelHeader onClose={() => selectField(null)} />

      <div className="config-panel__content">
        <BasicProperties field={selectedField} />

        <DisplayOptions field={selectedField} />

        {isStringField && <StringValidation field={selectedField} />}

        {isNumberField && <NumberValidation field={selectedField} />}

        {isArrayField && <ArrayValidation field={selectedField} />}

        {hasEnumOptions && <EnumEditor field={selectedField} />}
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
