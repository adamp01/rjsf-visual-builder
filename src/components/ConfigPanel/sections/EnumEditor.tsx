import { useState } from 'react';
import type { FormField } from '@rjsf-builder/types';
import { useFieldConfig } from '../hooks/useFieldConfig';

interface EnumEditorProps {
  field: FormField;
}

export function EnumEditor({ field }: EnumEditorProps) {
  const { updateFieldProperty } = useFieldConfig(field);
  const [newOption, setNewOption] = useState('');
  const enumValues = (field.validation?.enum as string[]) || [];

  const addOption = () => {
    if (newOption.trim()) {
      const newEnum = [...enumValues, newOption.trim()];
      updateFieldProperty({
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
    updateFieldProperty({
      validation: {
        ...field.validation,
        enum: newEnum,
      },
    });
  };

  const updateOption = (index: number, value: string) => {
    const newEnum = [...enumValues];
    newEnum[index] = value;
    updateFieldProperty({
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
