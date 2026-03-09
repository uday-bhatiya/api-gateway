import { v4 as uuidv4 } from "uuid";

export function requestTracking(req, res, next){
    const requestId = uuidv4();

    req.requestId = requestId;

    req.headers["x-request-id"] = requestId;
    res.setHeader("X-Request-Id", requestId);
    
    console.log(`[${requestId}] Incoming request: ${req.method} ${req.url}`);

    next();
};