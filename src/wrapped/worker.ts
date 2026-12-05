/// <reference lib="webworker" />
import { AdapterError, parseChatGPTExport } from './adapters/chatgpt';
import {
  ManifestDetectedError,
  parseClaudeCodeFiles,
  parseClaudeWebExport,
} from './adapters/claude';
import { computeWrappedStats } from './stats';
import type {
  ClaudeExtras,
  ClaudeSourceMode,
  NormalizedConversation,
  WorkerRequest,
  WorkerResponse,
  WrappedPlatform,
} from './types';

let cachedConversations: NormalizedConversation[] | null = null;
let cachedPlatform: WrappedPlatform = 'chatgpt';
let cachedSourceMode: ClaudeSourceMode | 'standard' = 'standard';
let cachedExtras: ClaudeExtras | undefined;

function post(msg: WorkerResponse) {
  self.postMessage(msg);
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const req = event.data;

  if (req.type === 'recompute') {
    if (!cachedConversations) {
      post({ type: 'error', requestId: req.requestId, errorKey: 'no_conversations' });
      return;
    }
    const stats = computeWrappedStats(
      cachedConversations,
      cachedPlatform,
      cachedSourceMode,
      req.targetYear,
      cachedExtras,
    );
    if (stats.totalMessages === 0) {
      post({ type: 'error', requestId: req.requestId, errorKey: 'empty_year' });
      return;
    }
    post({ type: 'result', requestId: req.requestId, stats });
    return;
  }

  try {
    let conversations: NormalizedConversation[] = [];
    let extras: ClaudeExtras | undefined;

    const onStatus = (
      messageKey: 'extracting' | 'reading' | 'computing' | 'scanning_jsonl',
      detail?: string,
    ) => {
      post({ type: 'status', requestId: req.requestId, messageKey, detail });
    };

    if (req.platform === 'chatgpt') {
      conversations = await parseChatGPTExport(req.files, onStatus);
    } else if (req.sourceMode === 'claude-code') {
      const parsed = await parseClaudeCodeFiles(req.files, onStatus);
      conversations = parsed.conversations;
      extras = parsed.extras;
    } else {
      const parsed = await parseClaudeWebExport(req.files, onStatus);
      conversations = parsed.conversations;
      extras = parsed.extras;
    }

    onStatus('computing');
    cachedConversations = conversations;
    cachedPlatform = req.platform;
    cachedSourceMode = req.sourceMode;
    cachedExtras = extras;

    const stats = computeWrappedStats(
      conversations,
      req.platform,
      req.sourceMode,
      req.targetYear,
      extras,
    );

    if (stats.totalMessages === 0) {
      post({ type: 'error', requestId: req.requestId, errorKey: 'empty_year' });
      return;
    }

    post({ type: 'result', requestId: req.requestId, stats });
  } catch (err) {
    if (err instanceof ManifestDetectedError) {
      post({
        type: 'manifest',
        requestId: req.requestId,
        links: err.links,
        createdAt: err.createdAt,
      });
      return;
    }
    if (err instanceof AdapterError) {
      post({
        type: 'error',
        requestId: req.requestId,
        errorKey: err.errorKey,
        detail: err.message,
      });
      return;
    }
    post({
      type: 'error',
      requestId: req.requestId,
      errorKey: 'invalid_json',
      detail: err instanceof Error ? err.message : String(err),
    });
  }
};
