import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { generateAccessToken, generateRefreshToken, verifyToken } from "../utils/jwt.js";
import { hashToken } from "../utils/hash.js";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        await User.create({ name, email, password: hashed });
        res.status(201).json({ message: "User created" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.sendStatus(401);

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.sendStatus(401);

        const accessToken = generateAccessToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        user.refreshToken = hashToken(refreshToken);
        await user.save();

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/api/auth/refresh",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.json({ accessToken, name: user.name });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const refresh = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        if (!token) return res.sendStatus(401);

        const hashed = hashToken(token);
        const user = await User.findOne({ refreshToken: hashed });
        if (!user) return res.sendStatus(403);

        await verifyToken(token);

        const newAccessToken = generateAccessToken(user._id);
        const newRefreshToken = generateRefreshToken(user._id);

        user.refreshToken = hashToken(newRefreshToken);
        await user.save();

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/api/auth/refresh",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.json({ accessToken: newAccessToken, name: user.name });
    } catch {
        res.sendStatus(403);
    }
};

export const logout = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        if (token) {
            await User.findOneAndUpdate({ refreshToken: hashToken(token) }, { refreshToken: null });
        }
        res.clearCookie("refreshToken", { path: "/api/auth/refresh" });
        res.sendStatus(204);
    } catch {
        res.sendStatus(500);
    }
};

export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password -refreshToken");
        if (!user) return res.sendStatus(404);
        res.json(user);
    } catch {
        res.sendStatus(500);
    }
};
