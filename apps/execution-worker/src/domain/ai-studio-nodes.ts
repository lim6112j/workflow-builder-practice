// Concrete node vocabulary for the AI Studio product. Owned by the worker,
// not by execution-core or @workflow-builder/types — those layers only know
// the generic BaseNode shape. A different product would define its own union
// here and register matching executors.

type TriggerNodeConfig = Record<string, never>;

type AiAgentNodeConfig = {
  systemPrompt: string; // supports {{namespace.path}} template references
};

export type DecisionBranchCondition = {
  x: string;
  y: string;
  comparisonOperator: string;
  logicalOperator?: 'AND' | 'OR';
};

type DecisionBranch = {
  id?: string;
  sourceHandle: string;
  label?: string;
  conditions: DecisionBranchCondition[];
};

type DecisionNodeConfig = {
  decisionBranches: DecisionBranch[];
};

export type TriggerNode = {
  id: string;
  type: 'ai-studio/trigger';
  config: TriggerNodeConfig;
};

export type AiAgentNode = {
  id: string;
  type: 'ai-studio/ai-agent';
  config: AiAgentNodeConfig;
};

export type DecisionNode = {
  id: string;
  type: 'ai-studio/decision';
  config: DecisionNodeConfig;
};

type WebhookNodeConfig = {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: string;
  body?: string;
  retryOnFailure?: boolean;
};

export type WebhookNode = {
  id: string;
  type: 'ai-studio/webhook';
  config: WebhookNodeConfig;
};

export type AiStudioNode = TriggerNode | AiAgentNode | DecisionNode | WebhookNode;
