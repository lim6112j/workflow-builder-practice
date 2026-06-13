import { NodeType, type PaletteItem } from '@workflowbuilder/sdk';

import { defaultPropertiesData } from './default-properties-data';
import { type CustomNodeSchema, schema } from './schema';
import { uischema } from './uischema';

export const customNodePaletteItem: PaletteItem<CustomNodeSchema> = {
  label: 'Custom Node',
  description: 'Run an LLM prompt',
  type: 'ai-studio/custom-node',
  icon: 'Airplane',
  templateType: NodeType.Node,
  defaultPropertiesData,
  schema,
  uischema,
};
