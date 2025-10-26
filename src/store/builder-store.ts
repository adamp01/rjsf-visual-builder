import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { FormField, RJSFSchema, UiSchema } from '@rjsf-builder/types';
import { generateJSONSchema, generateUISchema } from '@rjsf-builder/utils/schema-generator';

interface BuilderState {
  fields: FormField[];
  selectedFieldId: string | null;
  schema: RJSFSchema;
  uiSchema: UiSchema;
}

interface BuilderActions {
  addField: (field: FormField) => void;
  updateField: (id: string, updates: Partial<FormField>) => void;
  removeField: (id: string) => void;
  reorderFields: (startIndex: number, endIndex: number) => void;
  selectField: (id: string | null) => void;
  setFields: (fields: FormField[]) => void;
  regenerateSchemas: () => void;
}

export type BuilderStore = BuilderState & BuilderActions;

export const useBuilderStore: () => BuilderStore = create<BuilderStore>()(
  immer((set, get) => ({
    fields: [],
    selectedFieldId: null,
    schema: { type: 'object', properties: {} },
    uiSchema: {},

    addField: (field) => {
      set((state) => {
        state.fields.push(field);
      });
      get().regenerateSchemas();
    },

    updateField: (id, updates) => {
      set((state) => {
        const fieldIndex = state.fields.findIndex((f) => f.id === id);
        if (fieldIndex !== -1) {
          const oldId = state.fields[fieldIndex].id;
          state.fields[fieldIndex] = { ...state.fields[fieldIndex], ...updates };
          
          // If the ID changed and this field is selected, update the selectedFieldId
          if (updates.id && oldId === state.selectedFieldId) {
            state.selectedFieldId = updates.id;
          }
        }
      });
      get().regenerateSchemas();
    },

    removeField: (id) => {
      set((state) => {
        state.fields = state.fields.filter((f) => f.id !== id);
        if (state.selectedFieldId === id) {
          state.selectedFieldId = null;
        }
      });
      get().regenerateSchemas();
    },

    reorderFields: (startIndex, endIndex) => {
      set((state) => {
        const [removed] = state.fields.splice(startIndex, 1);
        state.fields.splice(endIndex, 0, removed);
      });
      get().regenerateSchemas();
    },

    selectField: (id) => {
      set((state) => {
        state.selectedFieldId = id;
      });
    },

    setFields: (fields) => {
      set((state) => {
        state.fields = fields;
      });
      get().regenerateSchemas();
    },

    regenerateSchemas: () => {
      const { fields } = get();
      const schema = generateJSONSchema(fields);
      const uiSchema = generateUISchema(fields);
      set((state) => {
        state.schema = schema;
        state.uiSchema = uiSchema as typeof state.uiSchema;
      });
    },
  }))
);
