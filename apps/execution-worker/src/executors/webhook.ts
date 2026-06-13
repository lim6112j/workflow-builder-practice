import { type ExecutionContext, NodeExecutionError, resolveTemplate } from '@workflow-builder/execution-core';

import type { WebhookNode } from '../domain/ai-studio-nodes';

type WebhookResult = {
  output: {
    status: number;
    body: string;
    headers: Record<string, string>;
  };
};

export async function executeWebhook(node: WebhookNode, context: ExecutionContext): Promise<WebhookResult> {
  const resolvedUrl = resolveTemplate(node.config.url, context);
  const resolvedBody = node.config.body ? resolveTemplate(node.config.body, context) : undefined;

  let parsedHeaders: Record<string, string> = {};
  if (node.config.headers) {
    const resolvedHeaders = resolveTemplate(node.config.headers, context);
    parsedHeaders = parseHeaders(resolvedHeaders);
  }

  const requestInit: RequestInit = {
    method: node.config.method,
    headers: parsedHeaders,
  };

  if (resolvedBody && node.config.method !== 'GET') {
    requestInit.body = resolvedBody;
  }

  try {
    const response = await fetch(resolvedUrl, requestInit);
    const responseBody = await response.text();

    const responseHeaders: Record<string, string> = {};
    for (const [key, value] of response.headers.entries()) {
      responseHeaders[key] = value;
    }

    return {
      output: {
        status: response.status,
        body: responseBody,
        headers: responseHeaders,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new NodeExecutionError('webhook_request_failed', `Webhook request failed: ${message}`);
  }
}

function parseHeaders(headersInput: string): Record<string, string> {
  if (!headersInput.trim()) {
    return {};
  }

  // Try parsing as JSON first
  try {
    const parsed = JSON.parse(headersInput);
    if (typeof parsed === 'object' && parsed !== null) {
      return Object.fromEntries(Object.entries(parsed).map(([key, value]) => [key, String(value)]));
    }
  } catch {
    // Not valid JSON, fall through to line-by-line parsing
  }

  // Parse as "Key: Value" lines
  const headers: Record<string, string> = {};
  for (const line of headersInput.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const separatorIndex = trimmed.indexOf(':');
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();
    if (key) {
      headers[key] = value;
    }
  }

  return headers;
}
