import { useDraggable } from '@dnd-kit/core';
import { DEFAULT_COMPONENTS } from '@rjsf-builder/types';
import type { ComponentMetadata } from '@rjsf-builder/types';
import './ComponentPalette.css';

interface DraggableComponentProps {
  component: ComponentMetadata;
}

function DraggableComponent({ component }: DraggableComponentProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${component.type}-${component.widget || 'default'}`,
    data: {
      component,
      source: 'palette',
    },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`component-palette__item ${isDragging ? 'component-palette__item--dragging' : ''}`}
    >
      <div className="component-palette__item-icon">{component.icon || '📝'}</div>
      <div className="component-palette__item-label">{component.label}</div>
    </div>
  );
}

interface ComponentPaletteProps {
  availableComponents?: ComponentMetadata[];
  customComponents?: ComponentMetadata[];
}

export function ComponentPalette({
  availableComponents = DEFAULT_COMPONENTS,
  customComponents = [],
}: ComponentPaletteProps) {
  const allComponents = [...availableComponents, ...customComponents];

  const categorizedComponents = allComponents.reduce(
    (acc, component) => {
      if (!acc[component.category]) {
        acc[component.category] = [];
      }
      acc[component.category].push(component);
      return acc;
    },
    {} as Record<string, ComponentMetadata[]>
  );

  const categoryOrder: Array<ComponentMetadata['category']> = [
    'basic',
    'advanced',
    'layout',
    'custom',
  ];

  return (
    <div className="component-palette">
      <h3 className="component-palette__title">Components</h3>

      {categoryOrder.map((category) => {
        const components = categorizedComponents[category];
        if (!components || components.length === 0) return null;

        return (
          <div key={category} className="component-palette__category">
            <h4 className="component-palette__category-title">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </h4>
            <div className="component-palette__items">
              {components.map((component, index) => (
                <DraggableComponent
                  key={`${component.type}-${component.widget || 'default'}-${index}`}
                  component={component}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
