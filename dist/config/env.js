import "dotenv/config";
const port = Number(process.env.Port);
if (!port) {
    throw new Error("port is not define or valid in env file");
}
const mongodb_uri = process.env.Mongodb_Uri;
if (!mongodb_uri) {
    throw new Error("mongodb_uri is not define or vvalid in env file");
}
export const env = {
    port,
    mongodb_uri,
};
//# sourceMappingURL=env.js.map