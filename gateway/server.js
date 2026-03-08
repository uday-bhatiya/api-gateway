import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { Auth } from "./middleware/Auth.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API gateway")
});

app.get("/users", Auth, createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true
}));

app.get("/orders", Auth, createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true
}));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT:${PORT}`);
});