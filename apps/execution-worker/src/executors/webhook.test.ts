import { describe, expect, it, vi } from 'vitest';

import type { WebhookNode } from '../domain/ai-studio-nodes';
import { executeWebhook } from './webhook';

const createMockContext = () => ({
  workflowId: 'wf-1',
  executionId: 'ex-1',
  triggerPayload: {},
  nodeOutputs: {},
  variables: {},
  global: {},
});

describe('executeWebhook', () => {
  it('should make a GET request and return status, body, and headers', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 200,
      text: async () => '{"ok": true}',
      headers: new Map([['content-type', 'application/json']]),
    });

    const node: WebhookNode = {
      id: 'node-1',
      type: 'ai-studio/webhook',
      config: {
        url: 'https://api.example.com/test',
        method: 'GET',
      },
    };

    const result = await executeWebhook(node, createMockContext());

    expect(globalThis.fetch).toHaveBeenCalledWith('https://api.example.com/test', {
      method: 'GET',
      headers: {},
    });
    expect(result.output.status).toBe(200);
    expect(result.output.body).toBe('{"ok": true}');
    expect(result.output.headers).toEqual({ 'content-type': 'application/json' });
  });

  it('should parse JSON headers and include body for POST', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 201,
      text: async () => 'created',
      headers: new Map(),
    });

    const node: WebhookNode = {
      id: 'node-2',
      type: 'ai-studio/webhook',
      config: {
        url: 'https://api.example.com/items',
        method: 'POST',
        headers: '{"Authorization": "Bearer token123"}',
        body: '{"name": "test"}',
      },
    };

    const result = await executeWebhook(node, createMockContext());

    expect(globalThis.fetch).toHaveBeenCalledWith('https://api.example.com/items', {
      method: 'POST',
      headers: { Authorization: 'Bearer token123' },
      body: '{"name": "test"}',
    });
    expect(result.output.status).toBe(201);
  });

  it('should parse line-by-line headers when not valid JSON', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 204,
      text: async () => '',
      headers: new Map(),
    });

    const node: WebhookNode = {
      id: 'node-3',
      type: 'ai-studio/webhook',
      config: {
        url: 'https://api.example.com/hook',
        method: 'DELETE',
        headers: 'X-Custom-Header: my-value\nAnother: value2',
      },
    };

    await executeWebhook(node, createMockContext());

    expect(globalThis.fetch).toHaveBeenCalledWith('https://api.example.com/hook', {
      method: 'DELETE',
      headers: {
        'X-Custom-Header': 'my-value',
        Another: 'value2',
      },
    });
  });

  it('should not include body for GET requests', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 200,
      text: async () => 'ok',
      headers: new Map(),
    });

    const node: WebhookNode = {
      id: 'node-4',
      type: 'ai-studio/webhook',
      config: {
        url: 'https://api.example.com/data',
        method: 'GET',
        body: 'should-be-ignored',
      },
    };

    await executeWebhook(node, createMockContext());

    expect(globalThis.fetch).toHaveBeenCalledWith('https://api.example.com/data', {
      method: 'GET',
      headers: {},
    });
  });

  it('should throw NodeExecutionError on fetch failure', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const node: WebhookNode = {
      id: 'node-5',
      type: 'ai-studio/webhook',
      config: {
        url: 'https://api.example.com/fail',
        method: 'GET',
      },
    };

    await expect(executeWebhook(node, createMockContext())).rejects.toThrow('Webhook request failed: Network error');
  });
});
