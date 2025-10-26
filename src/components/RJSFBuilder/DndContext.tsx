import { useState } from 'react';
import {
  DndContext as DndKitContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useBuilderStore } from '@rjsf-builder/store/builder-store';
import type { ComponentMetadata, FormField } from '@rjsf-builder/types';
import { generateFieldId } from '@rjsf-builder/utils/id-generator';

interface DndContextProps {
  children: React.ReactNode;
}

export function DndContext({ children }: DndContextProps) {
  const { fields, addField, reorderFields } = useBuilderStore();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    // Dragging from palette to canvas
    if (active.data.current?.source === 'palette' && over.id === 'form-canvas') {
      const component = active.data.current.component as ComponentMetadata;
      const newField: FormField = {
        ...component.defaultProps,
        id: generateFieldId(component.type),
        type: component.type,
        widget: component.widget,
        title: component.defaultProps.title || component.label,
      };
      addField(newField);
      return;
    }

    // Reordering within canvas
    if (active.id !== over.id) {
      const oldIndex = fields.findIndex((f) => f.id === active.id);
      const newIndex = fields.findIndex((f) => f.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        reorderFields(oldIndex, newIndex);
      }
    }
  };

  return (
    <DndKitContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      {children}
      <DragOverlay>
        {activeId ? (
          <div
            style={{
              padding: '12px',
              background: 'white',
              border: '2px solid #3b82f6',
              borderRadius: '6px',
              opacity: 0.9,
              cursor: 'grabbing',
            }}
          >
            Dragging...
          </div>
        ) : null}
      </DragOverlay>
    </DndKitContext>
  );
}
