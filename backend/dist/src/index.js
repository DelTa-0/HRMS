import app from "./setup/express.js";
const startServer = () => {
    try {
        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });
    }
    catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=index.js.map