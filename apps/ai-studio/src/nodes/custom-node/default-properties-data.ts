import type { NodeDataProperties } from '@workflowbuilder/sdk';

import type { CustomNodeSchema } from './schema';

export const defaultPropertiesData: NodeDataProperties<CustomNodeSchema> = {
  label: 'AI Agent',
  description: '',
  systemPrompt: '',
  errorPolicy: 'fail',
};
