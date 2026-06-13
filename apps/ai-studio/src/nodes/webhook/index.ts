import { NodeType, type PaletteItem } from '@workflowbuilder/sdk';

import { defaultPropertiesData } from './default-properties-data';
import { type WebhookNodeSchema, schema } from './schema';
import { uischema } from './uischema';

export const webhookNode: PaletteItem<WebhookNodeSchema> = {
  type: 'ai-studio/webhook',
  label: 'Webhook',
  description: 'Send data to an external HTTP endpoint',
  icon: 'Globe',
  templateType: NodeType.Node,
  defaultPropertiesData,
  schema,
  uischema,
  outputSchema: {
    type: 'default',
    properties: {
      status: { type: 'number', label: 'Status', description: 'HTTP response status code' },
      body: { type: 'string', label: 'Body', description: 'HTTP response body' },
      headers: { type: 'object', label: 'Headers', description: 'HTTP response headers' },
    },
  },
};
