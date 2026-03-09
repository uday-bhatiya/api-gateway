import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import { Auth } from "./middleware/Auth.js";
import rateLimit from "express-rate-limit";
import { requestTracking } from "./middleware/Tracking.js";

import CircuitBreaker from "opossum";
import axios from "axios";

import {logger} from "./logger.js";

async function callUserService() {
    const response = await axios.get("http://localhost:3001/users");
    return response.data;
};

const breaker = new CircuitBreaker(callUserService, {
    timeout: 3000,
    errorThresholdPercentage: 50,
    resetTimeout: 5000
});

breaker.on("open", () => {
    logger.warn({
        message: "Circuit breaker opened - User service unavailable"
    });
});

breaker.on("halfOpen", () => {
    logger.info({
        message: "Circuit breaker half-open - Testing user service"
    });
});

breaker.on("close", () => {
    logger.info({
        message: "Circuit breaker closed - User service recovered"
    });
});

breaker.fallback(() => {
    return {
        message: "User service temporarily unavailable"
    }
});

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


// app.get("/users", Auth, createProxyMiddleware({
//     target: "http://localhost:3001",
//     changeOrigin: true,
// }));

app.get("/users", Auth, async (req, res) => {

    logger.info({
        requestId: req.requestId,
        route: "/users",
        message: "Request received for users service"
    });

    try {
        const data = await breaker.fire();

        logger.info({
            requestId: req.requestId,
            message: "User service responded successfully"
        });

        res.json(data);
    } catch (error) {

        logger.error({
            requestId: req.requestId,
            message: "User service request failed",
            error: error.message
        });


        res.status(500).json({
            message: "Gateway error",
        })
    }
});

app.get("/orders", Auth, createProxyMiddleware({
    target: "http://localhost:3002",
    changeOrigin: true,
}));

const PORT = 3000;

app.listen(PORT, () => {
    // console.log(`Server is running on PORT:${PORT}`);
    logger.info({
        message: "API Gateway started",
        port: PORT
    });
});