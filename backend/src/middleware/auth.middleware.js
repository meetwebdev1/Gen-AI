import jwt from "jsonwebtoken";
import blacklistTokenModel from "../models/blacklistToken.model.js";

async function authMiddleware(req, res, next) {

    console.log("Cookies:", req.cookies);
    console.log("Authorization Header:", req.headers.authorization);

    let token = req.cookies?.token;

    if (!token) {
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }
    }

    console.log("Received Token:", token);

    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        });
    }

    const blacklisted = await blacklistTokenModel.findOne({ token });

    if (blacklisted) {
        return res.status(401).json({
            message: "Token Blacklisted"
        });
    }

    try {

        console.log("JWT Secret:", process.env.JWT_SECRET);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded:", decoded);

        req.user = decoded;

        next();

    } catch (err) {

        console.log("JWT VERIFY ERROR:");
        console.log(err);

        return res.status(401).json({
            message: err.message
        });

    }
}

export default authMiddleware;