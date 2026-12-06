import mongoose from "mongoose";
import { env } from "./env.js";
export const connectDatabase = async () => {
    try {
        await mongoose.connect(env.mongodb_uri);
        console.log("database connection successfull");
    }
    catch (error) {
        console.error("database connection failed", error);
    }
};
//# sourceMappingURL=database.js.map