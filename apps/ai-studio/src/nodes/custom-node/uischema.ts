import { getScope } from '@workflowbuilder/sdk';
import type { UISchema } from '@workflowbuilder/sdk';

import type { CustomNodeSchema } from './schema';

const scope = getScope<CustomNodeSchema>;

export const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    {
      type: 'Text',
      scope: scope('properties.label'),
      label: 'Title',
      placeholder: 'Node Title...',
    },
    {
      type: 'TextArea',
      scope: scope('properties.systemPrompt'),
      label: 'System Prompt',
      placeholder: 'Describe what the AI should do...',
      minRows: 5,
    },
    {
      type: 'Select',
      scope: scope('properties.errorPolicy'),
      label: 'Error Policy',
    },
  ],
};
