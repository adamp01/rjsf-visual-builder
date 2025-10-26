import type { FormField } from '@rjsf-builder/types';

interface DisplayOptionsProps {
  field: FormField;
  onUpdate: (updates: Partial<FormField>) => void;
}

export function DisplayOptions({ field, onUpdate }: DisplayOptionsProps) {
  const handleHideFieldChange = (checked: boolean) => {
    const newUiOptions = { ...field.uiOptions };
    if (checked) {
      newUiOptions['ui:widget'] = 'hidden';
    } else {
      delete newUiOptions['ui:widget'];
    }
    onUpdate({ uiOptions: newUiOptions });
  };

  const handleHideLabelChange = (checked: boolean) => {
    const newUiOptions = { ...field.uiOptions };
    if (checked) {
      newUiOptions['ui:title'] = ' ';
    } else {
      delete newUiOptions['ui:title'];
    }
    onUpdate({ uiOptions: newUiOptions });
  };

  return (
    <section className="config-panel__section">
      <h4 className="config-panel__section-title">Display Options</h4>

      <div className="config-panel__field">
        <label className="config-panel__checkbox-label">
          <input
            type="checkbox"
            className="config-panel__checkbox"
            checked={field.uiOptions?.['ui:widget'] === 'hidden'}
            onChange={(e) => handleHideFieldChange(e.target.checked)}
          />
          Hide this field (data only, not visible)
        </label>
      </div>

      <div className="config-panel__field">
        <label className="config-panel__checkbox-label">
          <input
            type="checkbox"
            className="config-panel__checkbox"
            checked={field.uiOptions?.['ui:title'] === ' '}
            onChange={(e) => handleHideLabelChange(e.target.checked)}
          />
          Hide field label (keeps description visible)
        </label>
      </div>
    </section>
  );
}
