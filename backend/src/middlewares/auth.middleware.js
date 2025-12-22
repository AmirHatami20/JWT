import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.sendStatus(401);

        const token = authHeader.split(" ")[1];
        if (!token) return res.sendStatus(401);

        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = {id: decoded.id};
        next();
    } catch (err) {
        return res.sendStatus(403);
    }
};
