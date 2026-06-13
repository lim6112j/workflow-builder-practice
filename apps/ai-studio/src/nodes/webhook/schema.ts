import type { NodeSchema } from '@workflowbuilder/sdk';

export const schema = {
  properties: {
    label: { type: 'string' },
    description: { type: 'string' },
    url: { type: 'string', format: 'uri' },
    method: {
      type: 'string',
      options: [
        { label: 'GET', value: 'GET' },
        { label: 'POST', value: 'POST' },
        { label: 'PUT', value: 'PUT' },
        { label: 'DELETE', value: 'DELETE' },
        { label: 'PATCH', value: 'PATCH' },
      ],
    },
    headers: { type: 'string' },
    body: { type: 'string' },
    accentColor: { type: 'string' },
    retryOnFailure: { type: 'boolean' },
  },
  required: ['url', 'method'],
} satisfies NodeSchema;
export type WebhookNodeSchema = typeof schema;
