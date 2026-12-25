// Plesk / Phusion Passenger entry point (keeps server.ts in the same Node.js process)
import 'tsx/esm';

await import('./server.ts');
