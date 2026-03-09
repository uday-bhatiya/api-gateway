import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { Auth } from "./middleware/Auth.js";
import rateLimit from "express-rate-limit";
import { requestTracking } from "./middleware/Tracking.js";

const limiter = rateLimit({
    windowMs: 60 * 1000, // this means 1 min
    max: 5, // allow 5 req per 1 min
    message: {
        message: "Too many request, please try again later"
    }
});

const app = express();

app.use(express.json());
app.use(requestTracking);
app.use(limiter);

app.get("/", (req, res) => {
    res.send("API gateway")
});


app.get("/users", Auth, createProxyMiddleware({
    target: "http://localhost:3001",
    changeOrigin: true,
}));

app.get("/orders", Auth, createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
}));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT:${PORT}`);
});