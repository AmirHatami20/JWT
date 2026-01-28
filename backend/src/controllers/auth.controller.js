import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {User} from "../models/User.js";
import {generateAccessToken, generateRefreshToken} from "../utils/jwt.js";
import {hashToken} from "../utils/hash.js";

export const register = async (req, res) => {
    try {
        const {name, email, password} = req.body;

        if (!email || !password || !name) {
            return res.status(400).json({message: "All fields required"});
        }

        const exists = await User.findOne({email});
        if (exists) {
            return res.status(409).json({message: "Email already in use"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({name, email, password: hashedPassword});

        res.status(201).json({message: "User created"});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

export const login = async (req, res) => {
    try {
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if (!user) return res.status(400).json({message: "User does not exist"});

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({message: "Passwords do not match"});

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

        res.json({accessToken});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

export const refresh = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) return res.sendStatus(401);

        const hashed = hashToken(refreshToken);

        const user = await User.findOne({refreshToken: hashed});
        if (!user) return res.sendStatus(401);

        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

        if (decoded.id !== user._id.toString()) {
            return res.sendStatus(403);
        }

        const accessToken = generateAccessToken(user.id)

        res.json({accessToken});
    } catch {
        res.sendStatus(403);
    }
};

export const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {
            await User.findOneAndUpdate(
                {refreshToken: hashToken(refreshToken)},
                {refreshToken: null}
            );
        }

        res.clearCookie("refreshToken", {
            path: "/api/auth/refresh",
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
        });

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
