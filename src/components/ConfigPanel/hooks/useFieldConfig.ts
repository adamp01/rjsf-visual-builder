import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { FormField } from '@rjsf-builder/types';

export function useFieldConfig(field: FormField) {
  const { updateField } = useBuilderStore();

  const updateFieldProperty = (updates: Partial<FormField>) => {
    updateField(field.id, updates);
  };

  const updateValidation = (key: string, value: unknown) => {
    const newValidation = { ...field.validation, [key]: value };
    updateFieldProperty({ validation: newValidation });
  };

  return {
    field,
    updateFieldProperty,
    updateValidation,
  };
}
