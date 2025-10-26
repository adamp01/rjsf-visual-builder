import type { FormField } from '@rjsf-builder/types';
import { useFieldConfig } from '../hooks/useFieldConfig';

interface DisplayOptionsProps {
  field: FormField;
}

export function DisplayOptions({ field }: DisplayOptionsProps) {
  const { updateFieldProperty } = useFieldConfig(field);

  const handleHideFieldChange = (checked: boolean) => {
    const newUiOptions = { ...field.uiOptions };
    if (checked) {
      newUiOptions['ui:widget'] = 'hidden';
    } else {
      delete newUiOptions['ui:widget'];
    }
    updateFieldProperty({ uiOptions: newUiOptions });
  };

  const handleHideLabelChange = (checked: boolean) => {
    const newUiOptions = { ...field.uiOptions };
    if (checked) {
      newUiOptions['ui:title'] = ' ';
    } else {
      delete newUiOptions['ui:title'];
    }
    updateFieldProperty({ uiOptions: newUiOptions });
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
