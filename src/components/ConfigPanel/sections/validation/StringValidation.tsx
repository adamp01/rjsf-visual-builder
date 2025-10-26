import type { FormField } from '@rjsf-builder/types';

interface StringValidationProps {
  field: FormField;
  onValidationUpdate: (key: string, value: unknown) => void;
}

export function StringValidation({ field, onValidationUpdate }: StringValidationProps) {
  return (
    <section className="config-panel__section">
      <h4 className="config-panel__section-title">Validation</h4>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-format">
          Format
        </label>
        <select
          id="field-format"
          className="config-panel__input"
          value={field.validation?.format || ''}
          onChange={(e) => onValidationUpdate('format', e.target.value || undefined)}
        >
          <option value="">None (plain text)</option>
          <option value="email">Email</option>
          <option value="uri">URI/URL</option>
          <option value="data-url">Data URL (File Upload)</option>
          <option value="date">Date</option>
          <option value="date-time">Date & Time</option>
          <option value="time">Time</option>
        </select>
        <p className="config-panel__help">Format determines the input type and validation</p>
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-minLength">
          Min Length
        </label>
        <input
          id="field-minLength"
          type="number"
          className="config-panel__input"
          value={field.validation?.minLength || ''}
          onChange={(e) => onValidationUpdate('minLength', parseInt(e.target.value) || undefined)}
          min="0"
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-maxLength">
          Max Length
        </label>
        <input
          id="field-maxLength"
          type="number"
          className="config-panel__input"
          value={field.validation?.maxLength || ''}
          onChange={(e) => onValidationUpdate('maxLength', parseInt(e.target.value) || undefined)}
          min="0"
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-pattern">
          Pattern (RegEx)
        </label>
        <input
          id="field-pattern"
          type="text"
          className="config-panel__input"
          value={field.validation?.pattern || ''}
          onChange={(e) => onValidationUpdate('pattern', e.target.value || undefined)}
          placeholder="^[A-Za-z]+$"
        />
      </div>
    </section>
  );
}
