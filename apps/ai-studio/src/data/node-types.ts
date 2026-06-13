import type { PaletteItemOrGroup } from '@workflowbuilder/sdk';

import { aiAgentPaletteItem } from '../nodes/ai-agent';
import { customNodePaletteItem } from '../nodes/custom-node';
import { decisionPaletteItem } from '../nodes/decision';
import { triggerPaletteItem } from '../nodes/trigger';
import { webhookNode } from '../nodes/webhook';

export const aiStudioNodeTypes: PaletteItemOrGroup[] = [
  {
    label: 'AI Studio',
    isOpen: true,
    groupItems: [triggerPaletteItem, aiAgentPaletteItem, decisionPaletteItem, customNodePaletteItem, webhookNode],
  },
];
