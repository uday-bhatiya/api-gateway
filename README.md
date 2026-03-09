# API Gateway with Node.js (Microservices Architecture)
## Overview

This project demonstrates how to build a production style API Gateway using Node.js and Express that routes traffic to multiple microservices.

The gateway acts as the single entry point for clients and handles several important backend responsibilities such as:

- Request Routing
- Authentication (JWT)
- Rate Limiting
- Request Tracing
- Circuit Breaker for fault tolerance
- Centralized Logging

The goal of this project is to understand real-world backend architecture patterns used in microservices systems, not just build a simple proxy server.

---

## Architecture
```
Client
  │
  ▼
API Gateway (Port 3000)
  ├── User Service (Port 3001)
  └── Order Service (Port 3002)
```
The client only communicates with the API Gateway, and the gateway forwards requests to the appropriate microservice

---

## Features
**1. API Gateway Routing**

The gateway routes incoming requests to the appropriate microservice.

Example routes:

GET /users  -> User Service

GET /orders -> Order Service

---

**2. JWT Authentication Middleware**

The gateway verifies JWT tokens before allowing requests to reach microservices.

Example request header:

Authorization: Bearer <JWT_TOKEN>

If the token is missing or invalid, the gateway blocks the request

---

**3. Rate Limiting**

To prevent API abuse and excessive traffic, the gateway implements rate limiting.

Current configuration:
- Maximum 5 requests per minute per IP

If the limit is exceeded, the gateway returns:

`429 Too Many Requests`

---

**4. Request Tracing**

Each incoming request receives a unique Request ID.

Example header:

`X-Request-ID: 8a72d31c`

This ID is forwarded to all microservices so the entire request flow can be traced across services.

---

**5. Circuit Breaker**

A Circuit Breaker protects the system from cascading failures.

If the User Service fails repeatedly:

- The circuit opens
- Requests stop being sent to the failing service
- A fallback response is returned

Fallback response example:

`User service temporarily unavailable`

---

**6. Centralized Logging**

The project uses Winston for structured logging.

Logs include:

- Request ID
- Route accessed
- Errors
- Service responses

Logs are written to:
```
console

gateway.log (file) 
```
---

**Technologies Used**

- Node.js
- Express
- http-proxy-middleware
- jsonwebtoken
- express-rate-limit
- opossum (Circuit Breaker)
- axios
- winston (Logging)
- uuid (Request Tracking)