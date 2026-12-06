import next from 'next';
import { createServer } from 'node:http';
process.env.NEXT_TELEMETRY_DISABLED = '1';
process.env.NEXT_IGNORE_INCORRECT_LOCKFILE = '1';
const port = Number(process.env.PORT || 3000);
process.env.SITE_URL ||= 'http://127.0.0.1:' + port;
const app = next({ dev: true, hostname: '127.0.0.1', port });
await app.prepare();
createServer(app.getRequestHandler()).listen(port, '127.0.0.1', () =>
  console.log('Lumora preview: http://127.0.0.1:' + port),
);
