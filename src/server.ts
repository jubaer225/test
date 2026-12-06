import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./app.js";

import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

const connect = async (): Promise<void> => {
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`database is running on port: ${env.port}`);
  });
};

connect();
