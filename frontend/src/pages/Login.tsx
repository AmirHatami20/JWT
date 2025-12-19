import { useEffect, useState } from "react";
import type {FormEvent} from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const { login, user } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (user) navigate("/");
    }, [user, navigate]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await login({ email, password });
            navigate("/");
        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <input
                    className="border p-2 rounded"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    className="border p-2 rounded"
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button className="bg-blue-500 text-white py-2 rounded" type="submit">
                    Login
                </button>
            </form>
            <p className="mt-4">
                Don't have an account? <Link className="text-blue-500" to="/register">Register</Link>
            </p>
        </div>
    );
};

export default Login;
