import type { RegistryWidgetsType, RegistryFieldsType, TemplatesType } from '@rjsf/utils';

export interface DesignSystemConfig {
  templates?: Partial<TemplatesType>;
  widgets?: Partial<RegistryWidgetsType>;
  fields?: Partial<RegistryFieldsType>;
}
