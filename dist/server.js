import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";
const connect = async () => {
    await connectDatabase();
    app.listen(env.port, () => {
        console.log(`database is running on port: ${env.port}`);
    });
};
connect();
//# sourceMappingURL=server.js.map