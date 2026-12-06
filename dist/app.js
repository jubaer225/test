import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Hello world",
    });
});
export default app;
//# sourceMappingURL=app.js.map