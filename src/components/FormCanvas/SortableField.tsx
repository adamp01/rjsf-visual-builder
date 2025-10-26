import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { FormField } from '@rjsf-builder/types';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';

interface SortableFieldProps {
  field: FormField;
  isSelected: boolean;
  onSelect: () => void;
}

export function SortableField({ field, isSelected, onSelect }: SortableFieldProps) {
  const { removeField } = useBuilderStore();

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: field.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getFieldIcon = (type: FormField['type']) => {
    switch (type) {
      case 'string':
        return '📝';
      case 'number':
      case 'integer':
        return '🔢';
      case 'boolean':
        return '☑️';
      case 'array':
        return '📋';
      case 'object':
        return '📦';
      default:
        return '📄';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`sortable-field ${isSelected ? 'sortable-field--selected' : ''} ${isDragging ? 'sortable-field--dragging' : ''}`}
      onClick={onSelect}
    >
      <div className="sortable-field__drag-handle" {...listeners} {...attributes}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <circle cx="3" cy="3" r="1" />
          <circle cx="9" cy="3" r="1" />
          <circle cx="3" cy="6" r="1" />
          <circle cx="9" cy="6" r="1" />
          <circle cx="3" cy="9" r="1" />
          <circle cx="9" cy="9" r="1" />
        </svg>
      </div>

      <div className="sortable-field__icon">{getFieldIcon(field.type)}</div>

      <div className="sortable-field__content">
        <div className="sortable-field__title">
          {field.title}
          {field.required && <span className="sortable-field__required">*</span>}
        </div>
        {field.description && (
          <div className="sortable-field__description">{field.description}</div>
        )}
        <div className="sortable-field__meta">
          {field.type}
          {field.validation?.format && ` • ${field.validation.format}`}
        </div>
      </div>

      <button
        className="sortable-field__delete"
        onClick={(e) => {
          e.stopPropagation();
          removeField(field.id);
        }}
        title="Delete field"
      >
        ×
      </button>
    </div>
  );
}
