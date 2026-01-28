import {useEffect, useState, type FormEvent} from "react";
import {useNavigate, Link} from "react-router-dom";
import {useAuth} from "../../context/AuthContext.tsx";

const Login = () => {
    const {login, user} = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (user) navigate("/");
    }, [user, navigate]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            await login({email, password});
            navigate("/");
        } catch (err: any) {
            alert(err.message || "Login failed");
        }
    };

    return (
        <div>
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
                Welcome Back
            </h2>
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input
                    className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    required
                />
                <input
                    className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button
                    className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition"
                    type="submit"
                >
                    Login
                </button>
            </form>
            <p className="mt-6 text-center text-gray-600">
                Don't have an account?{" "}
                <Link className="text-blue-500 font-medium hover:underline" to="/register">
                    Register
                </Link>
            </p>
        </div>
    );
};

export default Login;
