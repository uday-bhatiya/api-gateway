// Generate a JWT token for testing purposes

import jwt from "jsonwebtoken";

const token = jwt.sign(
    { userId: 1, name: "Levi" },
    "myjsonsecret",
    { expiresIn: "1h" }
);

console.log(token);