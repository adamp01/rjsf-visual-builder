import type { RegistryFieldsType, RegistryWidgetsType, TemplatesType } from '@rjsf/utils';

export interface DesignSystemConfig {
  templates?: Partial<TemplatesType>;
  widgets?: Partial<RegistryWidgetsType>;
  fields?: Partial<RegistryFieldsType>;
}
