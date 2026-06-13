import type { PaletteItem } from '@workflowbuilder/sdk';

import { defaultPropertiesData } from './default-properties-data';
import { type WebhookNodeSchema, schema } from './schema';
import { uischema } from './uischema';

export const webhookNode: PaletteItem<WebhookNodeSchema> = {
  type: 'webhook',
  label: 'Webhook',
  description: 'Send data to an external HTTP endpoint',
  icon: 'Globe', // see the WBIcon name union for valid icon names
  defaultPropertiesData,
  schema,
  uischema,
};
