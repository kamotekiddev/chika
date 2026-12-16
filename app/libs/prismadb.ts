import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

// One client per server process. In development, hot reloads re-run this
// module, so the client is kept on globalThis to stop each reload from
// opening another pool of database connections.
const client = globalThis.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalThis.prisma = client;

export default client;
