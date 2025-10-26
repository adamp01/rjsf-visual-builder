import type { FormField } from '@rjsf-builder/types';
import { useFieldConfig } from '../../hooks/useFieldConfig';

interface ArrayValidationProps {
  field: FormField;
}

export function ArrayValidation({ field }: ArrayValidationProps) {
  const { updateValidation } = useFieldConfig(field);
  return (
    <section className="config-panel__section">
      <h4 className="config-panel__section-title">Array Validation</h4>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-minItems">
          Min Items
        </label>
        <input
          id="field-minItems"
          type="number"
          className="config-panel__input"
          value={field.validation?.minItems || ''}
          onChange={(e) => updateValidation('minItems', parseInt(e.target.value) || undefined)}
          min="0"
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-maxItems">
          Max Items
        </label>
        <input
          id="field-maxItems"
          type="number"
          className="config-panel__input"
          value={field.validation?.maxItems || ''}
          onChange={(e) => updateValidation('maxItems', parseInt(e.target.value) || undefined)}
          min="0"
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__checkbox-label">
          <input
            type="checkbox"
            className="config-panel__checkbox"
            checked={field.validation?.uniqueItems || false}
            onChange={(e) => updateValidation('uniqueItems', e.target.checked)}
          />
          Unique items only
        </label>
      </div>
    </section>
  );
}
