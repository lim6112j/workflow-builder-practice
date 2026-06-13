import { rankWith, uiTypeIs } from '@jsonforms/core';
import type { JsonFormsRendererRegistryEntry } from '@jsonforms/core';
import { withJsonFormsControlProps } from '@jsonforms/react';
import { WorkflowBuilder } from '@workflowbuilder/sdk';

import '@workflowbuilder/sdk/style.css';

import { AiStudioControls } from '../components/controls/ai-studio-controls';
import { ExecutionHighlighting } from '../components/execution/highlighting';
import { ExecutionLogPanel } from '../components/execution/log-panel';
import { ExecutionNodeDetail } from '../components/execution/node-detail';
import { aiStudioTemplates } from '../data/ai-studio-templates';
import { aiStudioNodeTypes } from '../data/node-types';
import { plugin as aiStudioFeaturesPlugin } from '../plugin';

function ColorPicker({
  data,
  handleChange,
  path,
}: {
  data: string;
  handleChange: (path: string, value: string) => void;
  path: string;
}) {
  return <input type="color" value={data ?? '#000000'} onChange={(error) => handleChange(path, error.target.value)} />;
}
const colorPickerRenderer: JsonFormsRendererRegistryEntry = {
  tester: rankWith(5, uiTypeIs('ColorPicker')),
  renderer: withJsonFormsControlProps(ColorPicker),
};

export function App() {
  return (
    <WorkflowBuilder.Root
      name="ai-studio"
      nodeTypes={aiStudioNodeTypes}
      diagramTemplates={aiStudioTemplates}
      plugins={[aiStudioFeaturesPlugin]}
      jsonForm={{ renderers: [colorPickerRenderer] }}
      integration={{
        strategy: 'props',
        onDataSave: async (data) => {
          console.log('save', data);
          return 'success';
        },
      }}
    >
      <WorkflowBuilder.DefaultLayout />
      <AiStudioControls />
      <ExecutionLogPanel />
      <ExecutionNodeDetail />
      <ExecutionHighlighting />
    </WorkflowBuilder.Root>
  );
}
