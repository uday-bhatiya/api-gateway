import jwt from "jsonwebtoken"

const SECRET = "myjsonsecret";

export function Auth(req, res, next){
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({
            message: "Token required"
        });
    };

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.decode(token, SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }
}