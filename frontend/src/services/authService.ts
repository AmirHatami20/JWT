import api from "../utils/axios";

import type {LoginData, RegisterData, User} from "../types";

const register = (data: RegisterData) => {
    api.post("/auth/register", data)
};

const login = async (data: LoginData) => {
    const res = await api.post("/auth/login", data);
    localStorage.setItem("accessToken", res.data.accessToken);
    return res.data;
};

const logout = async () => {
    await api.post("/auth/logout");
    localStorage.removeItem("accessToken");
};

const refreshToken = async () => {
    const res = await api.post("/auth/refresh");
    localStorage.setItem("accessToken", res.data.accessToken);
    return res.data.accessToken;
};

const getMe = async (): Promise<User> => {
    const res = await api.get("/auth/getMe");
    return res.data;
};


export default {register, login, logout, refreshToken, getMe};
