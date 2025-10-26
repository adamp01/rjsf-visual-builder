import type { RJSFSchema, UiSchema } from '@rjsf/utils';
import type { ComponentMetadata } from './component';
import type { DesignSystemConfig } from './design-system';

export type { RJSFSchema, UiSchema };

export interface RJSFBuilderProps {
  designSystem?: DesignSystemConfig;
  onSchemaChange?: (schema: RJSFSchema, uiSchema: UiSchema) => void;
  initialSchema?: RJSFSchema;
  initialUiSchema?: UiSchema;
  availableComponents?: ComponentMetadata[];
  customComponents?: ComponentMetadata[];
  className?: string;
}
