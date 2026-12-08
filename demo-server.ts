import 'dotenv/config';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { areAnagrams } from './src/anagram-checker';

const port = Number(process.env.DEMO_PORT ?? 4173);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Anagram Checker</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 3rem auto; max-width: 42rem; padding: 0 1rem; }
      label { display: block; margin-top: 1rem; }
      input { box-sizing: border-box; margin-top: .35rem; padding: .6rem; width: 100%; }
      button { margin-top: 1rem; padding: .6rem 1rem; }
      [data-result="true"] { color: #176b32; }
      [data-result="false"], [data-result="error"] { color: #a32020; }
    </style>
  </head>
  <body>
    <main>
      <h1>Anagram Checker</h1>
      <p>Check whether two words or numeric strings contain the same characters.</p>
      <form id="anagram-form">
        <label for="string1">First string</label>
        <input id="string1" name="string1" type="text" value="listen" required>
        <label for="string2">Second string</label>
        <input id="string2" name="string2" type="text" value="silent" required>
        <button type="submit">Check</button>
      </form>
      <p id="result" role="status" aria-live="polite"></p>
    </main>
    <script>
      const form = document.getElementById('anagram-form');
      const result = document.getElementById('result');
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const values = new FormData(form);
        try {
          const response = await fetch('/api/anagram', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              string1: values.get('string1'),
              string2: values.get('string2'),
            }),
          });
          if (!response.ok) throw new Error('Request failed');
          const data = await response.json();
          result.dataset.result = String(data.isAnagram);
          result.textContent = data.isAnagram
            ? 'The strings are anagrams.'
            : 'The strings are not anagrams.';
        } catch {
          result.dataset.result = 'error';
          result.textContent = 'Unable to validate the strings.';
        }
      });
    </script>
  </body>
</html>`;

function sendJson(response: ServerResponse, statusCode: number, body: unknown): void {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

function readBody(request: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    request.on('data', (chunk: Buffer | string) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });
    request.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    request.on('error', reject);
  });
}

function isAnagramRequest(
  value: unknown,
): value is { string1: string; string2: string } {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'string1' in value &&
    typeof value.string1 === 'string' &&
    'string2' in value &&
    typeof value.string2 === 'string'
  );
}

async function handleRequest(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  if (request.method === 'GET' && request.url === '/') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(html);
    return;
  }

  if (request.method === 'POST' && request.url === '/api/anagram') {
    let payload: unknown;
    try {
      payload = JSON.parse(await readBody(request));
    } catch (error) {
      if (error instanceof SyntaxError) {
        sendJson(response, 400, { error: 'Request body must be valid JSON.' });
        return;
      }
      throw error;
    }

    if (!isAnagramRequest(payload)) {
      sendJson(response, 400, { error: 'string1 and string2 must both be strings.' });
      return;
    }

    sendJson(response, 200, {
      isAnagram: areAnagrams(payload.string1, payload.string2),
    });
    return;
  }

  sendJson(response, 404, { error: 'Not found' });
}

const server = createServer((request, response) => {
  void handleRequest(request, response).catch((error: unknown) => {
    console.error('Request handling failed:', error);
    if (!response.headersSent) {
      sendJson(response, 500, { error: 'Internal server error.' });
    } else {
      response.destroy();
    }
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Demo application listening at http://127.0.0.1:${port}`);
});
