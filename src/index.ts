export { RJSFBuilder } from '@rjsf-builder/components/RJSFBuilder/RJSFBuilder';
export { useBuilderStore } from '@rjsf-builder/store/builder-store';
export { DesignSystemRegistry } from '@rjsf-builder/plugins/design-system-registry';
export {
  generateJSONSchema,
  generateUISchema,
  parseSchemaToFields,
} from '@rjsf-builder/utils/schema-generator';

export type {
  RJSFBuilderProps,
  FormField,
  FieldType,
  WidgetType,
  ComponentMetadata,
  DesignSystemConfig,
  ValidationRules,
  ConditionalLogic,
  Condition,
  RJSFSchema,
  UiSchema,
} from '@rjsf-builder/types';

export { DEFAULT_COMPONENTS } from '@rjsf-builder/types';
