import { useState, useEffect } from 'react';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { FormField } from '@rjsf-builder/types';
import './ConfigPanel.css';

export function ConfigPanel() {
  const { fields, selectedFieldId, updateField, selectField } = useBuilderStore();
  const [idError, setIdError] = useState<string | null>(null);
  const [localId, setLocalId] = useState<string>('');

  const selectedField = fields.find((f) => f.id === selectedFieldId);

  // Sync local ID with selected field
  useEffect(() => {
    if (selectedField) {
      setLocalId(selectedField.id);
      setIdError(null);
    }
  }, [selectedFieldId, selectedField?.id]);

  if (!selectedField) {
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

  const handleFieldUpdate = (updates: Partial<FormField>) => {
    updateField(selectedField.id, updates);
  };

  const handleIdChange = (newId: string) => {
    // Validate ID: alphanumeric, underscores, hyphens only
    const sanitized = newId.replace(/[^a-zA-Z0-9_-]/g, '');
    setLocalId(sanitized);

    // Don't validate empty strings while editing
    if (!sanitized) {
      setIdError('ID cannot be empty');
      return;
    }

    // Check for duplicates
    const isDuplicate = fields.some((f) => f.id === sanitized && f.id !== selectedField.id);

    if (isDuplicate) {
      setIdError('This ID is already in use');
      return;
    }

    // Valid ID - update the field
    setIdError(null);
    if (sanitized !== selectedField.id) {
      handleFieldUpdate({ id: sanitized });
    }
  };

  const handleIdBlur = () => {
    // On blur, if ID is empty, restore the original
    if (!localId.trim()) {
      setLocalId(selectedField.id);
      setIdError(null);
    }
  };

  const handleValidationUpdate = (key: string, value: unknown) => {
    const newValidation = { ...selectedField.validation, [key]: value };
    handleFieldUpdate({ validation: newValidation });
  };

  return (
    <div className="config-panel">
      <div className="config-panel__header">
        <h3 className="config-panel__title">Configuration</h3>
        <button
          className="config-panel__close"
          onClick={() => selectField(null)}
          title="Close panel"
        >
          ×
        </button>
      </div>

      <div className="config-panel__content">
        {/* Basic Properties */}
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
              value={selectedField.title}
              onChange={(e) => handleFieldUpdate({ title: e.target.value })}
            />
          </div>

          <div className="config-panel__field">
            <label className="config-panel__label" htmlFor="field-description">
              Description
            </label>
            <textarea
              id="field-description"
              className="config-panel__textarea"
              value={selectedField.description || ''}
              onChange={(e) => handleFieldUpdate({ description: e.target.value })}
              rows={2}
            />
          </div>

          <div className="config-panel__field">
            <label className="config-panel__checkbox-label">
              <input
                type="checkbox"
                className="config-panel__checkbox"
                checked={selectedField.required || false}
                onChange={(e) => handleFieldUpdate({ required: e.target.checked })}
              />
              Required field
            </label>
          </div>
        </section>

        {/* Display Options */}
        <section className="config-panel__section">
          <h4 className="config-panel__section-title">Display Options</h4>

          <div className="config-panel__field">
            <label className="config-panel__checkbox-label">
              <input
                type="checkbox"
                className="config-panel__checkbox"
                checked={selectedField.uiOptions?.['ui:widget'] === 'hidden'}
                onChange={(e) => {
                  const newUiOptions = { ...selectedField.uiOptions };
                  if (e.target.checked) {
                    newUiOptions['ui:widget'] = 'hidden';
                  } else {
                    delete newUiOptions['ui:widget'];
                  }
                  handleFieldUpdate({ uiOptions: newUiOptions });
                }}
              />
              Hide this field (data only, not visible)
            </label>
          </div>

          <div className="config-panel__field">
            <label className="config-panel__checkbox-label">
              <input
                type="checkbox"
                className="config-panel__checkbox"
                checked={selectedField.uiOptions?.['ui:title'] === ' '}
                onChange={(e) => {
                  const newUiOptions = { ...selectedField.uiOptions };
                  if (e.target.checked) {
                    // Set ui:title to a space to hide the label but keep description
                    newUiOptions['ui:title'] = ' ';
                  } else {
                    // Remove ui:title to show the original title
                    delete newUiOptions['ui:title'];
                  }
                  handleFieldUpdate({ uiOptions: newUiOptions });
                }}
              />
              Hide field label (keeps description visible)
            </label>
          </div>
        </section>

        {/* Validation Rules */}
        {selectedField.type === 'string' && (
          <section className="config-panel__section">
            <h4 className="config-panel__section-title">Validation</h4>

            <div className="config-panel__field">
              <label className="config-panel__label" htmlFor="field-format">
                Format
              </label>
              <select
                id="field-format"
                className="config-panel__input"
                value={selectedField.validation?.format || ''}
                onChange={(e) => handleValidationUpdate('format', e.target.value || undefined)}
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
                value={selectedField.validation?.minLength || ''}
                onChange={(e) =>
                  handleValidationUpdate('minLength', parseInt(e.target.value) || undefined)
                }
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
                value={selectedField.validation?.maxLength || ''}
                onChange={(e) =>
                  handleValidationUpdate('maxLength', parseInt(e.target.value) || undefined)
                }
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
                value={selectedField.validation?.pattern || ''}
                onChange={(e) => handleValidationUpdate('pattern', e.target.value || undefined)}
                placeholder="^[A-Za-z]+$"
              />
            </div>
          </section>
        )}

        {(selectedField.type === 'number' || selectedField.type === 'integer') && (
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
                value={selectedField.validation?.minimum ?? ''}
                onChange={(e) =>
                  handleValidationUpdate(
                    'minimum',
                    e.target.value ? parseFloat(e.target.value) : undefined
                  )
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
                value={selectedField.validation?.maximum ?? ''}
                onChange={(e) =>
                  handleValidationUpdate(
                    'maximum',
                    e.target.value ? parseFloat(e.target.value) : undefined
                  )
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
                value={selectedField.validation?.multipleOf ?? ''}
                onChange={(e) =>
                  handleValidationUpdate(
                    'multipleOf',
                    e.target.value ? parseFloat(e.target.value) : undefined
                  )
                }
                min="0"
              />
            </div>
          </section>
        )}

        {selectedField.type === 'array' && (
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
                value={selectedField.validation?.minItems || ''}
                onChange={(e) =>
                  handleValidationUpdate('minItems', parseInt(e.target.value) || undefined)
                }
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
                value={selectedField.validation?.maxItems || ''}
                onChange={(e) =>
                  handleValidationUpdate('maxItems', parseInt(e.target.value) || undefined)
                }
                min="0"
              />
            </div>

            <div className="config-panel__field">
              <label className="config-panel__checkbox-label">
                <input
                  type="checkbox"
                  className="config-panel__checkbox"
                  checked={selectedField.validation?.uniqueItems || false}
                  onChange={(e) => handleValidationUpdate('uniqueItems', e.target.checked)}
                />
                Unique items only
              </label>
            </div>
          </section>
        )}

        {/* Enum Editor for Select/Radio */}
        {(selectedField.widget === 'select' || selectedField.widget === 'radio') && (
          <EnumEditor field={selectedField} onUpdate={handleFieldUpdate} />
        )}
      </div>
    </div>
  );
}

function EnumEditor({
  field,
  onUpdate,
}: {
  field: FormField;
  onUpdate: (updates: Partial<FormField>) => void;
}) {
  const [newOption, setNewOption] = useState('');
  const enumValues = (field.validation?.enum as string[]) || [];

  const addOption = () => {
    if (newOption.trim()) {
      const newEnum = [...enumValues, newOption.trim()];
      onUpdate({
        validation: {
          ...field.validation,
          enum: newEnum,
        },
      });
      setNewOption('');
    }
  };

  const removeOption = (index: number) => {
    const newEnum = enumValues.filter((_, i) => i !== index);
    onUpdate({
      validation: {
        ...field.validation,
        enum: newEnum,
      },
    });
  };

  const updateOption = (index: number, value: string) => {
    const newEnum = [...enumValues];
    newEnum[index] = value;
    onUpdate({
      validation: {
        ...field.validation,
        enum: newEnum,
      },
    });
  };

  return (
    <section className="config-panel__section">
      <h4 className="config-panel__section-title">Options</h4>

      <div className="enum-editor">
        {enumValues.map((option, index) => (
          <div key={index} className="enum-editor__item">
            <input
              type="text"
              className="config-panel__input"
              value={option}
              onChange={(e) => updateOption(index, e.target.value)}
            />
            <button
              className="enum-editor__remove"
              onClick={() => removeOption(index)}
              title="Remove option"
            >
              ×
            </button>
          </div>
        ))}

        <div className="enum-editor__add">
          <input
            type="text"
            className="config-panel__input"
            placeholder="New option..."
            value={newOption}
            onChange={(e) => setNewOption(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                addOption();
              }
            }}
          />
          <button className="enum-editor__add-button" onClick={addOption}>
            + Add
          </button>
        </div>
      </div>
    </section>
  );
}
