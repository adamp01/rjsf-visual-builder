import type { FormField } from '@rjsf-builder/types';

interface NumberValidationProps {
  field: FormField;
  onValidationUpdate: (key: string, value: unknown) => void;
}

export function NumberValidation({ field, onValidationUpdate }: NumberValidationProps) {
  return (
    <section className="config-panel__section">
      <h4 className="config-panel__section-title">Validation</h4>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-minimum">
          Minimum
        </label>
        <input
          id="field-minimum"
          type="number"
          className="config-panel__input"
          value={field.validation?.minimum ?? ''}
          onChange={(e) =>
            onValidationUpdate('minimum', e.target.value ? parseFloat(e.target.value) : undefined)
          }
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-maximum">
          Maximum
        </label>
        <input
          id="field-maximum"
          type="number"
          className="config-panel__input"
          value={field.validation?.maximum ?? ''}
          onChange={(e) =>
            onValidationUpdate('maximum', e.target.value ? parseFloat(e.target.value) : undefined)
          }
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-multipleOf">
          Multiple Of
        </label>
        <input
          id="field-multipleOf"
          type="number"
          className="config-panel__input"
          value={field.validation?.multipleOf ?? ''}
          onChange={(e) =>
            onValidationUpdate(
              'multipleOf',
              e.target.value ? parseFloat(e.target.value) : undefined
            )
          }
          min="0"
        />
      </div>
    </section>
  );
}
