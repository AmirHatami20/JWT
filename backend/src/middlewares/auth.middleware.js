import {verifyToken} from "../utils/jwt.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const header = req.headers.authorization;
        if (!header) return res.sendStatus(401);

        const token = header.split(" ")[1];
        if (!token) return res.sendStatus(401);

        req.user = await verifyToken(token);
        next();
    } catch {
        res.sendStatus(403);
    }
};
