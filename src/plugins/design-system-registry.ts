import type { RegistryFieldsType, RegistryWidgetsType, TemplatesType } from '@rjsf/utils';
import type { DesignSystemConfig } from '@rjsf-builder/types/design-system';

export class DesignSystemRegistry {
  private config: DesignSystemConfig;

  constructor(config?: DesignSystemConfig) {
    this.config = config || {};
  }

  getTemplates(): Partial<TemplatesType> {
    return this.config.templates || {};
  }

  getWidgets(): Partial<RegistryWidgetsType> {
    return this.config.widgets || {};
  }

  getFields(): Partial<RegistryFieldsType> {
    return this.config.fields || {};
  }

  hasCustomComponents(): boolean {
    return !!(this.config.templates || this.config.widgets || this.config.fields);
  }

  updateConfig(config: DesignSystemConfig): void {
    this.config = { ...this.config, ...config };
  }
}
