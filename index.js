const express = require("express");
const { exec } = require("child_process");
const crypto = require("crypto");
const app = express();
const port = 3000;

const GITHUB_SECRET = "oisndoi938y923oe98923h9h98y9y908";

app.use(express.json());

console.log("another one +++++++++++++++++ from github ......");

app.post("/webhook", (req, res) => {
    const signature = req.headers["x-hub-signature-256"];
    if (!signature) {
        return res.status(400).send("Webhook secret required.");
    }

    const hmac = crypto.createHmac("sha256", GITHUB_SECRET);
    const digest = "sha256=" + hmac.update(JSON.stringify(req.body)).digest("hex");

    if (signature !== digest) {
        return res.status(401).send("Invalid signature.");
    }

    res.status(200).send("Webhook received! Updating server...");

    // Execute the update script in the background
    exec("./update.sh", (error, stdout, stderr) => {
        if (error) {
            console.error(`exec error: ${error}`);
            return;
        }
        console.log(`stdout: ${stdout}`);
        console.error(`stderr: ${stderr}`);
    });
});

app.get("/", (req, res) => {
    res.send("Hello World! My version is 1.0\n");
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});