import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const appName = process.env.APP_NAME;
const appPort = process.env.APP_PORT;

const PORT = "8000";

const app = express();

app.use("/images", express.static(path.join(__dirname, "images")));

app.use("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
    console.log(`Request served by ${appName}`);
});

app.listen(PORT, () => {
    console.log(`Node ${appName} is listening to port`, appPort);
})