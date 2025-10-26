import { useState, useEffect } from 'react';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { FormField } from '@rjsf-builder/types';
import { useFieldConfig } from '../hooks/useFieldConfig';

interface BasicPropertiesProps {
  field: FormField;
}

export function BasicProperties({ field }: BasicPropertiesProps) {
  const { fields } = useBuilderStore();
  const { updateFieldProperty } = useFieldConfig(field);
  const [idError, setIdError] = useState<string | null>(null);
  const [localId, setLocalId] = useState(field.id);

  useEffect(() => {
    setLocalId(field.id);
    setIdError(null);
  }, [field.id]);

  const handleIdChange = (newId: string) => {
    const sanitized = newId.replace(/[^a-zA-Z0-9_-]/g, '');
    setLocalId(sanitized);

    if (!sanitized) {
      setIdError('ID cannot be empty');
      return;
    }

    const isDuplicate = fields.some((f) => f.id === sanitized && f.id !== field.id);
    if (isDuplicate) {
      setIdError('This ID is already in use');
      return;
    }

    setIdError(null);
    if (sanitized !== field.id) {
      updateFieldProperty({ id: sanitized });
    }
  };

  const handleIdBlur = () => {
    if (!localId.trim()) {
      setLocalId(field.id);
      setIdError(null);
    }
  };

  return (
    <section className="config-panel__section">
      <h4 className="config-panel__section-title">Basic Properties</h4>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-id">
          Field ID
        </label>
        <input
          id="field-id"
          type="text"
          className={`config-panel__input ${idError ? 'config-panel__input--error' : ''}`}
          value={localId}
          onChange={(e) => handleIdChange(e.target.value)}
          onBlur={handleIdBlur}
          placeholder="field_name"
        />
        {idError ? (
          <p className="config-panel__error">{idError}</p>
        ) : (
          <p className="config-panel__help">
            Letters, numbers, underscores, and hyphens only. Must be unique.
          </p>
        )}
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-title">
          Title
        </label>
        <input
          id="field-title"
          type="text"
          className="config-panel__input"
          value={field.title}
          onChange={(e) => updateFieldProperty({ title: e.target.value })}
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__label" htmlFor="field-description">
          Description
        </label>
        <textarea
          id="field-description"
          className="config-panel__textarea"
          value={field.description || ''}
          onChange={(e) => updateFieldProperty({ description: e.target.value })}
          rows={2}
        />
      </div>

      <div className="config-panel__field">
        <label className="config-panel__checkbox-label">
          <input
            type="checkbox"
            className="config-panel__checkbox"
            checked={field.required || false}
            onChange={(e) => updateFieldProperty({ required: e.target.checked })}
          />
          Required field
        </label>
      </div>
    </section>
  );
}
