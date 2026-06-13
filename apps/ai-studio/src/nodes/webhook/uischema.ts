import type { UISchema } from '@workflowbuilder/sdk';

export const uischema: UISchema = {
  type: 'VerticalLayout',
  elements: [
    { type: 'Text', scope: '#/properties/label' },
    { type: 'TextArea', scope: '#/properties/description' },
    { type: 'Text', scope: '#/properties/url' },
    { type: 'Select', scope: '#/properties/method' },
    { type: 'Text', scope: '#/properties/accentColor' },
    { type: 'Switch', scope: '#/properties/retryOnFailure' },
  ],
};
