import api from "../utils/axios";
import refreshApi from "../utils/refreshAxios";
import type {LoginData, RegisterData, User} from "../types";

const register = async (data: RegisterData) => {
    const res = await api.post("/auth/register", data);
    return res.data;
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
    const res = await refreshApi.get("/auth/refresh");
    return res.data;
};

const getMe = async (): Promise<User> => {
    const res = await api.get("/auth/getMe");
    return res.data;
};

export default {
    register,
    login,
    logout,
    refreshToken,
    getMe,
};
