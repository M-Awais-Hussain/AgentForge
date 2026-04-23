/**
 * SSE (Server-Sent Events) Client for AgentForge.
 * Connects to streaming backend endpoints and dispatches events to Zustand store.
 */

const API_BASE_URL = 'http://localhost:8000';

let abortController = null;

/**
 * Stream code analysis and refactoring via SSE.
 */
export async function streamRefactor(code, language, agents, store) {
  // Cancel any existing stream
  cancelStream();

  abortController = new AbortController();

  store.startProcessing();

  try {
    const response = await fetch(`${API_BASE_URL}/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, language, agents }),
      signal: abortController.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data:')) {
          const dataStr = line.slice(5).trim();
          if (!dataStr) continue;

          try {
            const event = JSON.parse(dataStr);
            handleEvent(event, store);
          } catch (e) {
            // Not valid JSON, skip
          }
        }
      }
    }

    // Process any remaining buffer
    if (buffer.startsWith('data:')) {
      const dataStr = buffer.slice(5).trim();
      if (dataStr) {
        try {
          const event = JSON.parse(dataStr);
          handleEvent(event, store);
        } catch (e) {
          // skip
        }
      }
    }
  } catch (err) {
    if (err.name === 'AbortError') {
      store.addLog({ type: 'log', step: 'system', message: 'Stream cancelled', timestamp: new Date().toISOString() });
    } else {
      store.setError(err.message || 'Connection failed');
      store.addLog({ type: 'error', step: 'system', message: err.message, timestamp: new Date().toISOString() });
    }
  } finally {
    store.stopProcessing();
    abortController = null;
  }
}



/**
 * Cancel the current stream.
 */
export function cancelStream() {
  if (abortController) {
    abortController.abort();
    abortController = null;
  }
}

/**
 * Handle incoming SSE events for code analysis.
 */
function handleEvent(event, store) {
  switch (event.type) {
    case 'log':
      store.addLog(event);
      break;

    case 'step':
      store.updateStep(event.step, event.status);
      store.addLog(event);
      break;

    case 'result':
      store.setResult(event.data);
      break;

    case 'error':
      store.setError(event.message);
      store.addLog(event);
      if (event.step && event.step !== 'system') {
        store.updateStep(event.step, 'failed');
      }
      break;

    case 'done':
      break;

    default:
      break;
  }
}


/**
 * Legacy REST calls (kept for backward compat).
 */
export async function refactorCode(code, language) {
  const resp = await fetch(`${API_BASE_URL}/refactor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, language }),
  });
  return resp.json();
}

