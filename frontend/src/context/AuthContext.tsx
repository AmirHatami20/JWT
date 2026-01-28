import {
    createContext,
    type ReactNode,
    useContext,
    useEffect,
    useState,
    useCallback,
} from "react";
import authService from "../services/authService";
import type {User} from "../types";

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (data: { email: string; password: string }) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({children}: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const loadUser = useCallback(async () => {
        const token = localStorage.getItem("accessToken");
        if (!token) {
            setIsLoading(false);
            return;
        }
        try {
            const data = await authService.getMe();
            setUser(data);
        } catch {
            setUser(null);
            localStorage.removeItem("accessToken");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let mounted = true;
        const init = async () => {
            if (!mounted) return;
            await loadUser();
        };
        init();
        return () => {
            mounted = false;
        };
    }, [loadUser]);

    const login = async (data: { email: string; password: string }) => {
        try {
            const {accessToken} = await authService.login(data);
            localStorage.setItem("accessToken", accessToken);
            await loadUser();
        } catch (err: any) {
            throw (err.response?.data?.message);
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
        } finally {
            setUser(null);
            localStorage.removeItem("accessToken");
        }
    };

    return (
        <AuthContext.Provider value={{user, isLoading, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
};
